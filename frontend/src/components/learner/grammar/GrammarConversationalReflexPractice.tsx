"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import JapaneseFuriganaText from "@/components/learner/JapaneseFuriganaText";
import GrammarFormulaViewer from "@/components/learner/grammar/GrammarFormulaViewer";
import emaSentenceDataset from "@/data/emaSentenceData.json";
import {
  MessageSquare,
  Volume2,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Trophy,
  Timer,
  Keyboard,
  Lightbulb,
} from "lucide-react";

export interface ReflexOption {
  textJp: string;
  textVi: string;
  isCorrect: boolean;
}

export interface ReflexScenario {
  id: number;
  npcName: string;
  npcAvatar: string;
  npcRole: string;
  npcJp: string;
  npcVi: string;
  promptVi: string;
  grammarPattern?: string;
  grammarStructure?: string;
  options: ReflexOption[];
}

interface GrammarConversationalReflexPracticeProps {
  lessonNum: number;
  grammarPoints?: any[];
  onComplete?: () => void;
}

const NPC_PROFILES = [
  { name: "Tanaka", avatar: "👨‍💼", role: "Đồng nghiệp" },
  { name: "Yamada", avatar: "👨‍🏫", role: "Thầy giáo" },
  { name: "Kimura", avatar: "👩‍💼", role: "Trưởng phòng" },
  { name: "Santos", avatar: "👱‍♂️", role: "Bạn học" },
  { name: "Miller", avatar: "👨‍💼", role: "Kỹ sư" },
  { name: "Sakura", avatar: "👧", role: "Bạn thân" },
  { name: "Sato", avatar: "👵", role: "Chủ nhà" },
];

let sharedReflexAudioCtx: AudioContext | null = null;
let cachedReflexVoice: SpeechSynthesisVoice | null = null;

function getReflexAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!sharedReflexAudioCtx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) sharedReflexAudioCtx = new AudioCtx();
    }
    if (sharedReflexAudioCtx && sharedReflexAudioCtx.state === "suspended") {
      sharedReflexAudioCtx.resume();
    }
    return sharedReflexAudioCtx;
  } catch (e) {
    return null;
  }
}

function getReflexJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  if (cachedReflexVoice) return cachedReflexVoice;
  const voices = window.speechSynthesis.getVoices();
  cachedReflexVoice = voices.find(
    (v) => v.lang === "ja-JP" || v.lang.startsWith("ja") || v.lang.includes("JP")
  ) || null;
  return cachedReflexVoice;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedReflexVoice = null;
  };
}

function playSound(type: "click" | "correct" | "wrong" | "victory") {
  const ctx = getReflexAudioContext();
  if (!ctx) return;
  try {
    if (type === "click") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === "correct") {
      const notes = [523.25, 659.25, 783.99];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.08);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + idx * 0.08 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.15);
      });
    } else if (type === "wrong") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + 0.22);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.22);
    }
  } catch (e) {}
}

function speakJapaneseText(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();

  if (!text || !/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(text)) {
    return;
  }

  // Convert Kanji（furigana） -> furigana for 100% accurate phonetic TTS reading
  let cleanText = text.replace(/[\u4e00-\u9faf]+（([^）]+)）/g, "$1");
  cleanText = cleanText.replace(/（[^）]*）/g, "").replace(/\s+/g, "");

  if (!cleanText) return;

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;

  const jaVoice = getReflexJapaneseVoice();
  if (jaVoice) {
    utterance.voice = jaVoice;
  }

  window.speechSynthesis.speak(utterance);
}

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function GrammarConversationalReflexPractice({
  lessonNum,
  onComplete,
}: GrammarConversationalReflexPracticeProps) {
  const [rawItems, setRawItems] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Speed reflex timer mode
  const [isTimerMode, setIsTimerMode] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(10);

  // Fetch Ema Game items from PostgreSQL Backend API (with JSON fallback)
  useEffect(() => {
    let isMounted = true;
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api/v1";

    fetch(`${baseUrl}/curriculum/ema-game/lessons/${lessonNum}`)
      .then((res) => res.json())
      .then((resData) => {
        if (isMounted && resData.success && Array.isArray(resData.data) && resData.data.length > 0) {
          setRawItems(resData.data);
        } else {
          loadFallback();
        }
      })
      .catch(() => {
        if (isMounted) loadFallback();
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    function loadFallback() {
      const jsonLessons = (emaSentenceDataset as any)?.lessons;
      if (jsonLessons && jsonLessons[String(lessonNum)] && Array.isArray(jsonLessons[String(lessonNum)])) {
        setRawItems(jsonLessons[String(lessonNum)]);
      } else {
        setRawItems([]);
      }
    }
  }, [lessonNum]);

  // Format Japanese sentence cleanly without fragmented spaces
  const formatJpSentence = (raw: any): string => {
    if (Array.isArray(raw)) {
      return raw.join("");
    }
    return String(raw || "").replace(/\|/g, "").replace(/\s+/g, "").trim();
  };

  // Generate clean dialogue scenarios using reviewed sentence dataset
  const scenarios: ReflexScenario[] = useMemo(() => {
    if (!rawItems || rawItems.length === 0) return [];

    const npcQuestions = [
      "これ を 日本語（にほんご）で 言（い）ってください。",
      "次（つぎ）の 質問（しつもん）に 答（こた）えてください。",
      "準備（じゅんび）は いいですか。答（こた）えてください。",
      "日本語（にほんご）で 反射（はんしゃ）して 答（こた）えてください。"
    ];

    return rawItems.map((item, idx) => {
      const profile = NPC_PROFILES[idx % NPC_PROFILES.length];
      const targetJp = formatJpSentence(item.targetBlocks);

      // Pick 2 distinct distractors from the current lesson dataset
      const otherItems = rawItems.filter((_, i) => i !== idx);
      const d1Item = otherItems.length > 0 ? otherItems[idx % otherItems.length] : null;
      const d2Item = otherItems.length > 1 ? otherItems[(idx + 1) % otherItems.length] : d1Item;

      const correctOption: ReflexOption = {
        textJp: targetJp,
        textVi: item.promptVi,
        isCorrect: true,
      };

      const d1Option: ReflexOption = {
        textJp: d1Item ? formatJpSentence(d1Item.targetBlocks) : "いいえ、違（ちが）います。",
        textVi: d1Item ? d1Item.promptVi : "Không, không phải.",
        isCorrect: false,
      };

      const d2Option: ReflexOption = {
        textJp: d2Item ? formatJpSentence(d2Item.targetBlocks) : "すみません、わかりません。",
        textVi: d2Item ? d2Item.promptVi : "Xin lỗi, tôi không biết.",
        isCorrect: false,
      };

      const options = shuffle([correctOption, d1Option, d2Option]);
      const npcLine = npcQuestions[idx % npcQuestions.length];

      return {
        id: item.id || idx + 1,
        npcName: profile.name,
        npcAvatar: profile.avatar,
        npcRole: profile.role,
        npcJp: npcLine,
        npcVi: `Hãy diễn đạt câu: "${item.promptVi}"`,
        promptVi: item.promptVi,
        grammarPattern: item.grammarPattern,
        grammarStructure: item.grammarStructure,
        options,
      };
    });
  }, [rawItems]);

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOptIdx, setSelectedOptIdx] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentScenario = scenarios[currentIdx];

  // Auto read NPC prompt line on scenario load & reset timer
  useEffect(() => {
    if (currentScenario) {
      speakJapaneseText(currentScenario.npcJp);
    }
    setSelectedOptIdx(null);
    setIsAnswered(false);
    if (isTimerMode) {
      setTimeLeft(10);
    }
  }, [currentIdx, currentScenario, isTimerMode]);

  // Speed Mode timer countdown hook
  useEffect(() => {
    if (!isTimerMode || isAnswered || isFinished || !currentScenario) return;
    if (timeLeft <= 0) {
      setIsAnswered(true);
      playSound("wrong");
      return;
    }

    const timerId = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [isTimerMode, timeLeft, isAnswered, isFinished, currentScenario]);

  const handleSelectOption = useCallback((idx: number) => {
    if (isAnswered || !currentScenario) return;
    playSound("click");
    setSelectedOptIdx(idx);
    speakJapaneseText(currentScenario.options[idx].textJp);
  }, [isAnswered, currentScenario]);

  const handleCheckAnswer = useCallback(() => {
    if (selectedOptIdx === null || isAnswered || !currentScenario) return;
    setIsAnswered(true);

    const isCorrect = currentScenario.options[selectedOptIdx].isCorrect;
    if (isCorrect) {
      playSound("correct");
      setScore((prev) => prev + 1);
    } else {
      playSound("wrong");
    }
  }, [selectedOptIdx, isAnswered, currentScenario]);

  const handleNextStep = useCallback(() => {
    if (currentIdx + 1 < scenarios.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      playSound("victory");
      setIsFinished(true);
      if (onComplete) onComplete();
    }
  }, [currentIdx, scenarios.length, onComplete]);

  // Keyboard shortcut handler (Key 1, 2, 3 and Enter/Space)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isFinished || loading) return;

      if (e.key === "1" && currentScenario?.options[0]) {
        handleSelectOption(0);
      } else if (e.key === "2" && currentScenario?.options[1]) {
        handleSelectOption(1);
      } else if (e.key === "3" && currentScenario?.options[2]) {
        handleSelectOption(2);
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        if (!isAnswered && selectedOptIdx !== null) {
          handleCheckAnswer();
        } else if (isAnswered) {
          handleNextStep();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFinished, loading, currentScenario, isAnswered, selectedOptIdx, handleSelectOption, handleCheckAnswer, handleNextStep]);

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOptIdx(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  if (loading) {
    return (
      <div className="bg-[#1C1412] rounded-3xl p-8 border border-[#C65D4B]/30 text-center text-[#E8DCCF]">
        <div className="w-8 h-8 border-4 border-[#C65D4B] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-xs font-bold">Đang tải dữ liệu phản xạ hội thoại...</p>
      </div>
    );
  }

  if (!currentScenario || scenarios.length === 0) {
    return (
      <div className="bg-[#1C1412] rounded-3xl p-8 border border-[#C65D4B]/30 text-center text-[#E8DCCF]">
        <p className="text-sm font-bold">Chưa có dữ liệu bài luyện phản xạ cho Bài {lessonNum}.</p>
      </div>
    );
  }

  if (isFinished) {
    const accuracy = Math.round((score / scenarios.length) * 100);

    return (
      <div className="bg-gradient-to-br from-[#1C1412] via-[#241A18] to-[#170E0C] rounded-3xl p-6 sm:p-10 border-2 border-[#C65D4B]/40 shadow-xl text-center relative overflow-hidden animate-fadeIn">
        <div className="w-20 h-20 bg-gradient-to-br from-[#F59E0B] to-[#C65D4B] rounded-3xl flex items-center justify-center mx-auto mb-5 text-white shadow-lg shadow-[#C65D4B]/30 animate-bounce">
          <Trophy className="w-10 h-10" />
        </div>

        <span className="px-3.5 py-1 bg-[#C65D4B] text-white font-black text-xs rounded-full uppercase tracking-wider inline-block mb-2">
          BÀI #{lessonNum} • PHẢN XẠ HỘI THOẠI
        </span>

        <h3 className="text-2xl sm:text-3xl font-black text-white mb-2">
          HOÀN THÀNH LUYỆN PHẢN XẠ! 🎉
        </h3>
        <p className="text-[#A08E84] text-sm font-bold mb-6 max-w-md mx-auto">
          Bạn đã xử lý phản xạ thành công <span className="text-[#F59E0B] font-black">{score}/{scenarios.length}</span> tình huống tiếng Nhật!
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto mb-8">
          <div className="bg-[#2B201D] border border-[#E8DCCF]/20 rounded-2xl p-4">
            <span className="text-[10px] font-black text-[#A08E84] uppercase block">ĐIỂM SỐ</span>
            <span className="text-2xl font-black text-[#C65D4B]">{score}/{scenarios.length}</span>
          </div>

          <div className="bg-[#2B201D] border border-[#E8DCCF]/20 rounded-2xl p-4">
            <span className="text-[10px] font-black text-[#A08E84] uppercase block">TỶ LỆ CHUẨN</span>
            <span className="text-2xl font-black text-emerald-400">{accuracy}%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C65D4B] via-[#E0533C] to-[#C65D4B] hover:brightness-110 text-white font-black px-8 py-3.5 rounded-2xl shadow-lg shadow-[#C65D4B]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Luyện Phản Xạ Lại Từ Đầu</span>
        </button>
      </div>
    );
  }

  const correctJpText = currentScenario.options.find((o) => o.isCorrect)?.textJp || "";

  return (
    <div className="bg-gradient-to-br from-[#1C1412] via-[#241A18] to-[#170E0C] rounded-3xl p-5 sm:p-7 border-2 border-[#C65D4B]/30 shadow-xl relative overflow-hidden">
      {/* Top HUD Header */}
      <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[#E8DCCF]/15 relative z-10">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#C65D4B] text-white text-xs font-black rounded-xl shadow-xs flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4" />
            <span>PHẢN XẠ HỘI THOẠI • BÀI {lessonNum}</span>
          </span>
          <span className="px-2.5 py-0.5 bg-[#2B201D] border border-[#E8DCCF]/20 text-[#A08E84] text-xs font-extrabold rounded-lg">
            Tình huống {currentIdx + 1} / {scenarios.length}
          </span>
        </div>

        {/* Speed Timer & Score Badges */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsTimerMode(!isTimerMode)}
            className={`px-3 py-1 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1 border ${
              isTimerMode
                ? "bg-[#C65D4B] text-white border-rose-400 shadow-md animate-pulse"
                : "bg-[#2B201D] text-[#A08E84] border-[#E8DCCF]/20 hover:text-white"
            }`}
            title="Bật/Tắt chế độ đếm ngược phản xạ siêu tốc (10s)"
          >
            <Timer className="w-3.5 h-3.5" />
            <span>{isTimerMode ? `⏱️ ${timeLeft}s` : "Phản xạ 10s"}</span>
          </button>

          <span className="px-3 py-1 bg-[#2B201D] text-[#F59E0B] border border-[#F59E0B]/30 text-xs font-black rounded-full">
            ⭐ {score} điểm
          </span>
        </div>
      </div>

      {/* Main NPC Dialogue Card */}
      <div className="bg-[#251B18] border-2 border-[#E8DCCF]/20 rounded-2xl p-5 mb-5 relative z-10 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#C65D4B] text-xl rounded-2xl flex items-center justify-center shrink-0 shadow-md">
              {currentScenario.npcAvatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-[#F59E0B]">
                  {currentScenario.npcName}
                </span>
                <span className="text-[10px] font-bold text-[#A08E84] bg-white/5 px-2 py-0.5 rounded-md border border-white/10">
                  {currentScenario.npcRole}
                </span>
              </div>
              <div className="text-xs text-[#E8DCCF] font-bold pt-0.5 font-jp flex items-center gap-1.5">
                <JapaneseFuriganaText text={currentScenario.npcJp} />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => speakJapaneseText(currentScenario.npcJp)}
            className="p-2 bg-[#332420] hover:bg-[#3D2C27] rounded-xl text-[#F59E0B] transition-colors cursor-pointer"
            title="Nghe giọng đọc NPC"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* Learner Task Prompt Card */}
        <div className="p-4 bg-[#1A1210] border border-[#C65D4B]/30 rounded-xl text-center space-y-1">
          <span className="text-[10px] font-serif font-black text-[#C65D4B] uppercase tracking-widest block">
            ⛩️ PHẢN XẠ NÓI/CHỌN CÂU TIẾNG NHẬT TƯƠNG ỨNG:
          </span>
          <h4 className="text-lg sm:text-xl font-black text-white leading-snug">
            &ldquo;{currentScenario.promptVi}&rdquo;
          </h4>

          {(currentScenario.grammarStructure || currentScenario.grammarPattern) && (
            <div className="pt-1.5 flex flex-wrap items-center justify-center gap-1.5">
              <span className="text-[10px] font-bold text-[#A08E84]">CẤU TRÚC ÁP DỤNG:</span>
              <GrammarFormulaViewer
                structure={currentScenario.grammarStructure}
                pattern={currentScenario.grammarPattern}
                compact
              />
            </div>
          )}
        </div>
      </div>

      {/* Options Selection */}
      <div className="space-y-3 mb-6 relative z-10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black text-[#A08E84] uppercase tracking-wider block">
            💬 CHỌN CÂU PHẢN XẠ TIẾNG NHẬT CHUẨN:
          </span>
          <span className="text-[10px] font-bold text-[#A08E84]/70 flex items-center gap-1 hidden sm:flex">
            <Keyboard className="w-3 h-3" /> Phím tắt: [1], [2], [3]
          </span>
        </div>

        {currentScenario.options.map((opt, idx) => {
          let style =
            "bg-[#251B18] hover:bg-[#2F221F] border-[#E8DCCF]/20 text-white hover:border-[#C65D4B]";

          if (isAnswered) {
            if (opt.isCorrect) {
              style =
                "bg-emerald-950/90 border-2 border-emerald-400 text-emerald-100 font-black";
            } else if (idx === selectedOptIdx) {
              style =
                "bg-rose-950/90 border-2 border-rose-500 text-rose-100 font-black";
            } else {
              style = "bg-[#1A1210] border-white/5 text-[#6E5D55] opacity-40";
            }
          } else if (selectedOptIdx === idx) {
            style =
              "bg-[#382622] border-2 border-[#C65D4B] text-white font-black shadow-md";
          }

          return (
            <div
              key={idx}
              className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-all duration-150 flex items-center justify-between gap-3 ${style}`}
            >
              <button
                type="button"
                onClick={() => handleSelectOption(idx)}
                disabled={isAnswered}
                className="flex items-center gap-3 flex-1 min-w-0 text-left cursor-pointer"
              >
                <span className="w-7 h-7 bg-[#1A1210] border border-[#E8DCCF]/20 rounded-xl text-xs font-black text-[#F59E0B] flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>

                <div className="flex-1 min-w-0">
                  <div className="text-base sm:text-lg font-black leading-snug font-jp">
                    <JapaneseFuriganaText text={opt.textJp} />
                  </div>
                </div>
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => speakJapaneseText(opt.textJp)}
                  className="p-1.5 hover:bg-[#3D2C27] rounded-lg text-[#A08E84] hover:text-[#F59E0B] transition-colors cursor-pointer"
                  title="Nghe phát âm thẻ này"
                >
                  <Volume2 className="w-4 h-4" />
                </button>

                {isAnswered && opt.isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Feedback & Detailed Review Card */}
      {isAnswered && (
        <div
          className={`p-4 rounded-2xl mb-5 border-2 text-xs font-bold space-y-2 relative z-10 animate-fadeIn ${
            selectedOptIdx !== null && currentScenario.options[selectedOptIdx]?.isCorrect
              ? "bg-emerald-950/90 border-emerald-400/60 text-emerald-100"
              : "bg-rose-950/90 border-rose-500/60 text-rose-100"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-black">
              {selectedOptIdx !== null && currentScenario.options[selectedOptIdx]?.isCorrect ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Phản xạ rất chuẩn xác! 🎉 (+1 điểm)</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-400" />
                  <span>{timeLeft <= 0 ? "Hết thời gian phản xạ (10s)!" : "Chưa chính xác!"}</span>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => speakJapaneseText(correctJpText)}
              className="px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-xl transition-colors cursor-pointer text-xs font-bold flex items-center gap-1 shrink-0"
              title="Nghe toàn bộ câu hoàn chỉnh"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Nghe câu đúng</span>
            </button>
          </div>

          <div className="space-y-1.5 text-xs">
            <p>
              Đáp án đúng: <span className="font-mono font-black text-[#F59E0B] font-jp">{correctJpText}</span>
            </p>
            {(currentScenario.grammarStructure || currentScenario.grammarPattern) && (
              <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                <span className="opacity-90 font-bold">Cấu trúc:</span>
                <GrammarFormulaViewer
                  structure={currentScenario.grammarStructure}
                  pattern={currentScenario.grammarPattern}
                  compact
                />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Bottom Actions */}
      <div className="flex justify-end relative z-10">
        {!isAnswered ? (
          <button
            type="button"
            onClick={handleCheckAnswer}
            disabled={selectedOptIdx === null}
            className={`px-8 py-3.5 rounded-2xl font-black text-xs sm:text-sm transition-all shadow-md cursor-pointer ${
              selectedOptIdx !== null
                ? "bg-gradient-to-r from-[#C65D4B] via-[#E0533C] to-[#C65D4B] hover:brightness-110 text-white shadow-[#C65D4B]/30 hover:scale-105 active:scale-95"
                : "bg-[#2B201D] text-[#6E5D55] cursor-not-allowed shadow-none"
            }`}
          >
            KIỂM TRA PHẢN XẠ (Enter)
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNextStep}
            className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#C65D4B] via-[#E0533C] to-[#C65D4B] hover:brightness-110 text-white font-black text-xs sm:text-sm rounded-2xl shadow-lg shadow-[#C65D4B]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>{currentIdx + 1 < scenarios.length ? "TÌNH HUỐNG TIẾP theo (Enter)" : "XEM KẾT QUẢ PHẢN XẠ"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
