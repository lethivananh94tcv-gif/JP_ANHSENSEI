"use client";

import { useState, useEffect, useMemo } from "react";
import JapaneseFuriganaText from "@/components/learner/JapaneseFuriganaText";
import GrammarFormulaViewer from "@/components/learner/grammar/GrammarFormulaViewer";
import emaSentenceDataset from "@/data/emaSentenceData.json";
import {
  Gamepad2,
  RefreshCw,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Award,
  Sparkles,
  Volume2,
  Lightbulb,
  Zap,
  RotateCcw,
  Trophy,
} from "lucide-react";

export interface EmaChallenge {
  id: number;
  promptVi: string;
  targetBlocks: string[];
  grammarPattern?: string;
  grammarStructure?: string;
}

export interface GrammarPointInput {
  grammarId?: number;
  pattern: string;
  meaning: string;
  explanation: string;
  structure?: string;
  examples?: {
    japaneseText: string;
    furiganaText?: string;
    meaningVi: string;
  }[];
}

interface GrammarEmaSentenceGameProps {
  lessonNum: number;
  grammarPoints?: GrammarPointInput[];
  onComplete?: () => void;
}

let sharedAudioCtx: AudioContext | null = null;
let cachedVoice: SpeechSynthesisVoice | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  try {
    if (!sharedAudioCtx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume();
    }
    return sharedAudioCtx;
  } catch (e) {
    return null;
  }
}

function getJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return null;
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  cachedVoice = voices.find(
    (v) => v.lang === "ja-JP" || v.lang.startsWith("ja") || v.lang.includes("JP")
  ) || null;
  return cachedVoice;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoice = null;
  };
}

// Play short synthesized sound effects via Web Audio API
function playSoundEffect(type: "click" | "correct" | "wrong" | "victory") {
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    if (type === "click") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.08);
    } else if (type === "correct") {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.07);
        gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + idx * 0.07 + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + idx * 0.07);
        osc.stop(ctx.currentTime + idx * 0.07 + 0.15);
      });
    } else if (type === "wrong") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(140, ctx.currentTime + 0.25);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.linearRampToValueAtTime(0.01, ctx.currentTime + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.25);
    }
  } catch (e) {}
}

// Speak Japanese text via browser Speech Synthesis API
function speakJapaneseText(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();

  if (!text || !/[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff]/.test(text)) {
    return;
  }

  let cleanText = text.replace(/[\u4e00-\u9faf]+（([^）]+)）/g, "$1");
  cleanText = cleanText.replace(/（[^）]*）/g, "").replace(/\s+/g, "");

  if (!cleanText) return;

  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.lang = "ja-JP";
  utterance.rate = 0.88;

  const jaVoice = getJapaneseVoice();
  if (jaVoice) {
    utterance.voice = jaVoice;
  }

  window.speechSynthesis.speak(utterance);
}

// Smart Tokenizer for Japanese grammar example sentences
export function autoGenerateEmaChallenges(
  points: GrammarPointInput[],
  lessonNum: number
): EmaChallenge[] {
  if (!points || points.length === 0) return getLessonEmaFallback(lessonNum);

  const challenges: EmaChallenge[] = [];
  let cId = 1;

  points.forEach((point) => {
    if (point.examples && point.examples.length > 0) {
      point.examples.forEach((ex) => {
        const rawJp = ex.furiganaText || ex.japaneseText || "";
        if (!rawJp.trim()) return;

        // Try splitting by whitespace if available
        let blocks = rawJp.split(/\s+/).filter(Boolean);

        // If no whitespace in sentence, split by Japanese particles or mid-point
        if (blocks.length < 2) {
          const particleRegex = /(は|が|を|に|へ|で|と|から|まで|も|より|の)/g;
          const matchIndices: number[] = [];
          let match;
          while ((match = particleRegex.exec(rawJp)) !== null) {
            matchIndices.push(match.index + match[0].length);
          }

          if (matchIndices.length > 0) {
            blocks = [];
            let lastIdx = 0;
            matchIndices.forEach((idx) => {
              if (idx > lastIdx) {
                blocks.push(rawJp.substring(lastIdx, idx));
                lastIdx = idx;
              }
            });
            if (lastIdx < rawJp.length) {
              blocks.push(rawJp.substring(lastIdx));
            }
          } else {
            const mid = Math.floor(rawJp.length / 2);
            blocks = [rawJp.slice(0, mid), rawJp.slice(mid)];
          }
        }

        if (blocks.length >= 2) {
          challenges.push({
            id: cId++,
            promptVi: ex.meaningVi || point.meaning,
            targetBlocks: blocks,
            grammarPattern: point.pattern,
            grammarStructure: point.structure,
          });
        }
      });
    }
  });

  return challenges.length > 0 ? challenges : getLessonEmaFallback(lessonNum);
}

function getLessonEmaFallback(num: number): EmaChallenge[] {
  const jsonLessons = (emaSentenceDataset as any)?.lessons;
  if (jsonLessons && jsonLessons[String(num)] && Array.isArray(jsonLessons[String(num)]) && jsonLessons[String(num)].length > 0) {
    return jsonLessons[String(num)];
  }

  if (num === 1) {
    return [
      {
        id: 1,
        promptVi: "Tôi là sinh viên.",
        targetBlocks: ["私（わたし）は", "学生（がくせい）", "です。"],
        grammarPattern: "N1 は N2 です",
        grammarStructure: "N1 + は + N2 + です",
      },
      {
        id: 2,
        promptVi: "Anh Tanaka là giáo viên.",
        targetBlocks: ["田中（たなか）さんは", "先生（せんせい）", "です。"],
        grammarPattern: "N1 は N2 です",
        grammarStructure: "N1 + は + N2 + です",
      },
      {
        id: 3,
        promptVi: "Anh Yamada không phải là bác sĩ.",
        targetBlocks: ["山田（やまだ）さんは", "医者（いしゃ）", "ではありません。"],
        grammarPattern: "N1 は N2 ではありません",
        grammarStructure: "N1 + は + N2 + ではありません",
      },
      {
        id: 4,
        promptVi: "Anh Miller có phải nhân viên công ty không?",
        targetBlocks: ["ミラーさんは", "会社員（かいしゃいん）", "ですか。"],
        grammarPattern: "N1 は N2 ですか",
        grammarStructure: "N1 + は + N2 + ですか？",
      },
    ];
  }

  if (num === 20) {
    return [
      {
        id: 1,
        promptVi: "Ngày mai tớ sẽ đi Tokyo.",
        targetBlocks: ["明日（あした）", "東京（とうきょう）へ", "行（い）く。"],
        grammarPattern: "普通形 [動詞]",
        grammarStructure: "Thể thông thường: V-る",
      },
      {
        id: 2,
        promptVi: "Món mì ramen này ngon lắm đấy.",
        targetBlocks: ["この ラーメン、", "すごく", "おいしいよ。"],
        grammarPattern: "普通形 [い形容詞]",
        grammarStructure: "Thể thông thường: 〜い",
      },
      {
        id: 3,
        promptVi: "Hôm nay rảnh không? ... Ừ, rảnh chứ.",
        targetBlocks: ["今日（きょう） 暇（ひま）？", "... うん、", "暇（ひま）だよ。"],
        grammarPattern: "普通形 [な形容詞]",
        grammarStructure: "Lược bỏ だ ở cuối câu hỏi nghi vấn",
      },
    ];
  }

  if (num === 27) {
    return [
      {
        id: 1,
        promptVi: "Tôi có thể đọc được chữ Hán.",
        targetBlocks: ["私（わたし）は", "漢字（かんじ）が", "読（よ）めます。"],
        grammarPattern: "動詞の可能形 (V-可能形)",
        grammarStructure: "N + が + V-可能形",
      },
      {
        id: 2,
        promptVi: "Tôi chỉ có vỏn vẹn 1000 yên.",
        targetBlocks: ["千円（せんえん）しか", "ありません。"],
        grammarPattern: "〜しか〜ない",
        grammarStructure: "N + しか + V-ない",
      },
      {
        id: 3,
        promptVi: "Từ cửa sổ có thể nhìn thấy núi Phú Sĩ.",
        targetBlocks: ["窓（まど）から", "富士山（ふじさん）が", "見（み）えます。"],
        grammarPattern: "〜が見えます / 〜が聞こえます",
        grammarStructure: "N + が + 見えます",
      },
    ];
  }

  if (num === 29) {
    return [
      {
        id: 1,
        promptVi: "Cửa sổ đang mở (trạng thái mở duy trì).",
        targetBlocks: ["窓（まど）が", "開（あ）いています。"],
        grammarPattern: "N が 自動詞-ています",
        grammarStructure: "N + が + V(tự động từ)-ています",
      },
      {
        id: 2,
        promptVi: "Tôi trót lỡ làm rơi mất hộ chiếu rồi.",
        targetBlocks: ["パスポートを", "落（お）として", "しまいました。"],
        grammarPattern: "V-てしまいました",
        grammarStructure: "V-て + しまいました",
      },
    ];
  }

  return [
    {
      id: 1,
      promptVi: "Tôi học tiếng Nhật mỗi ngày.",
      targetBlocks: ["私（わたし）は", "毎日（まいにち）", "日本語（にほんご）を", "勉強（べんきょう）します。"],
      grammarPattern: `Ngữ pháp Bài ${num}`,
      grammarStructure: "N + を + V-ます",
    },
  ];
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function GrammarEmaSentenceGame({
  lessonNum,
  grammarPoints,
  onComplete,
}: GrammarEmaSentenceGameProps) {
  const [dbChallenges, setDbChallenges] = useState<EmaChallenge[] | null>(null);

  useEffect(() => {
    let isMounted = true;
    const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api/v1";
    fetch(`${baseUrl}/curriculum/ema-game/lessons/${lessonNum}`)
      .then((res) => res.json())
      .then((resData) => {
        if (isMounted && resData.success && Array.isArray(resData.data) && resData.data.length > 0) {
          setDbChallenges(resData.data);
        }
      })
      .catch((err) => {
        console.warn("Lỗi kết nối API Ema Game PostgreSQL, sử dụng dữ liệu JSON fallback:", err);
      });

    return () => {
      isMounted = false;
    };
  }, [lessonNum]);

  const challenges = useMemo(() => {
    if (dbChallenges && dbChallenges.length > 0) {
      return dbChallenges;
    }
    return getLessonEmaFallback(lessonNum);
  }, [dbChallenges, lessonNum]);

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [streak, setStreak] = useState<number>(0);
  const [maxStreak, setMaxStreak] = useState<number>(0);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [status, setStatus] = useState<"IDLE" | "CORRECT" | "WRONG">("IDLE");
  const [isFinished, setIsFinished] = useState<boolean>(false);

  const currentChallenge = challenges[currentIdx] || challenges[0];
  const targetBlocks = currentChallenge ? currentChallenge.targetBlocks : [];

  const [availableBlocks, setAvailableBlocks] = useState<{ id: string; text: string }[]>([]);
  const [userOrderedBlocks, setUserOrderedBlocks] = useState<{ id: string; text: string }[]>([]);

  // Initialize word blocks when current challenge changes
  useEffect(() => {
    if (!targetBlocks || targetBlocks.length === 0) return;
    const blocksWithId = targetBlocks.map((t, i) => ({
      id: `${t}_${i}_${i}`,
      text: t,
    }));
    setAvailableBlocks(shuffleArray(blocksWithId));
    setUserOrderedBlocks([]);
    setStatus("IDLE");
    setShowHint(false);
  }, [currentIdx, currentChallenge?.id]);

  const handleSelectWord = (item: { id: string; text: string }) => {
    if (status !== "IDLE") return;
    playSoundEffect("click");
    speakJapaneseText(item.text);

    setUserOrderedBlocks((prev) => [...prev, item]);
    setAvailableBlocks((prev) => prev.filter((b) => b.id !== item.id));
  };

  const handleRemoveWord = (item: { id: string; text: string }) => {
    if (status !== "IDLE") return;
    playSoundEffect("click");

    setUserOrderedBlocks((prev) => prev.filter((b) => b.id !== item.id));
    setAvailableBlocks((prev) => [...prev, item]);
  };

  const handleCheckAnswer = () => {
    if (userOrderedBlocks.length === 0) return;

    const userText = userOrderedBlocks.map((b) => b.text).join(" ");
    const targetText = targetBlocks.join(" ");

    // Also accept matching without extra spaces
    const userClean = userOrderedBlocks.map((b) => b.text).join("");
    const targetClean = targetBlocks.join("");

    if (userText === targetText || userClean === targetClean) {
      playSoundEffect("correct");
      speakJapaneseText(targetText);
      setStatus("CORRECT");
      setScore((prev) => prev + 1);

      setStreak((prev) => {
        const next = prev + 1;
        if (next > maxStreak) setMaxStreak(next);
        return next;
      });
    } else {
      playSoundEffect("wrong");
      setStatus("WRONG");
      setStreak(0);
    }
  };

  const handleNextChallenge = () => {
    if (currentIdx + 1 < challenges.length) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      playSoundEffect("victory");
      setIsFinished(true);
      if (onComplete) onComplete();
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setIsFinished(false);
    setStatus("IDLE");
  };

  if (isFinished) {
    const accuracy = Math.round((score / challenges.length) * 100);

    return (
      <div className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF3EB] to-[#FFF7F5] rounded-3xl p-6 sm:p-10 border-2 border-[#C65D4B]/40 shadow-xl text-center relative overflow-hidden animate-fadeIn">
        {/* Decorative Golden Confetti Sparks */}
        <div className="absolute top-0 right-0 p-6 opacity-20 text-4xl pointer-events-none select-none">🌸 ⛩️ ✨</div>
        <div className="absolute bottom-0 left-0 p-6 opacity-20 text-4xl pointer-events-none select-none">🎉 🏯 🎌</div>

        <div className="w-24 h-24 bg-gradient-to-br from-[#F59E0B] to-[#C65D4B] rounded-3xl flex items-center justify-center mx-auto mb-5 text-white shadow-lg shadow-[#C65D4B]/30 animate-bounce">
          <Trophy className="w-12 h-12" />
        </div>

        <span className="px-3.5 py-1 bg-[#C65D4B] text-white font-black text-xs rounded-full uppercase tracking-wider inline-block mb-2">
          BÀI #{lessonNum} • GAME XẾP CÂU EMA
        </span>

        <h3 className="text-2xl sm:text-3xl font-black text-[#231917] mb-2">
          CHÚC MỪNG BẠN ĐÃ HOÀN THÀNH! 🎉
        </h3>
        <p className="text-[#6E5D55] text-sm sm:text-base font-bold mb-6 max-w-md mx-auto">
          Bạn đã thể hiện phản xạ ghép câu xuất sắc với mẫu ngữ pháp Bài {lessonNum}!
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3 max-w-lg mx-auto mb-8">
          <div className="bg-white border-2 border-[#E8DCCF] rounded-2xl p-3.5 shadow-2xs">
            <span className="text-[10px] font-black text-[#8B6F5A] uppercase block">ĐIỂM SỐ</span>
            <span className="text-xl sm:text-2xl font-black text-[#C65D4B]">{score}/{challenges.length}</span>
          </div>

          <div className="bg-white border-2 border-[#E8DCCF] rounded-2xl p-3.5 shadow-2xs">
            <span className="text-[10px] font-black text-[#8B6F5A] uppercase block">TỶ LỆ CHUẨN</span>
            <span className="text-xl sm:text-2xl font-black text-amber-600">{accuracy}%</span>
          </div>

          <div className="bg-white border-2 border-[#E8DCCF] rounded-2xl p-3.5 shadow-2xs">
            <span className="text-[10px] font-black text-[#8B6F5A] uppercase block">STREAK CAO NHẤT</span>
            <span className="text-xl sm:text-2xl font-black text-emerald-600">🔥 {maxStreak}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#C65D4B] via-[#E0533C] to-[#C65D4B] hover:brightness-110 text-white font-black px-8 py-4 rounded-2xl shadow-lg shadow-[#C65D4B]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer text-sm"
        >
          <RotateCcw className="w-5 h-5" />
          <span>Thử Thách Lại Từ Đầu</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EB] to-[#FFF7F4] rounded-3xl p-5 sm:p-7 border-2 border-[#E8DCCF] shadow-lg relative overflow-hidden">
      {/* Background Decorative Ema Wooden Stamp Overlay */}
      <div className="absolute right-4 top-2 pointer-events-none select-none text-7xl font-serif font-black text-[#C65D4B]/5">
        絵馬
      </div>

      {/* Game HUD Header */}
      <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[#E8DFD1] relative z-10">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 bg-[#C65D4B] text-white text-xs font-black rounded-xl shadow-2xs flex items-center gap-1.5">
            <Gamepad2 className="w-4 h-4" />
            <span>GAME XẾP CÂU EMA</span>
          </span>
          <span className="px-2.5 py-0.5 bg-white border border-[#E5D7C7] text-[#76655A] text-xs font-extrabold rounded-lg">
            Câu {currentIdx + 1} / {challenges.length}
          </span>
        </div>

        {/* Streak & Score pill */}
        <div className="flex items-center gap-2 text-xs font-black">
          {streak > 1 && (
            <span className="px-2.5 py-1 bg-amber-100 border border-amber-300 text-amber-900 rounded-full animate-bounce flex items-center gap-1">
              🔥 Combo x{streak}
            </span>
          )}
          <span className="px-3 py-1 bg-[#FFF0ED] text-[#C65D4B] border border-[#F9CDC5] rounded-full">
            ⭐ {score} điểm
          </span>
        </div>
      </div>

      {/* Target Vietnamese Meaning Card (Japanese Wooden Ema Plaque Style) */}
      <div className="bg-white/95 border-2 border-[#E5D5C3] hover:border-[#C65D4B]/40 rounded-2xl p-5 mb-5 shadow-sm text-center relative z-10 space-y-2">
        <div className="flex items-center justify-center gap-2">
          <span className="text-[10px] font-serif font-black text-[#8B6F5A] uppercase tracking-widest bg-[#FAF3E8] px-3 py-0.5 rounded-full border border-[#E5D7C7]">
            ⛩️ DỊCH SANG TIẾNG NHẬT CHUẨN
          </span>

          {currentChallenge.grammarPattern && (
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="text-[10px] font-black text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-2.5 py-0.5 rounded-full transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Lightbulb className="w-3 h-3 text-amber-500" />
              <span>{showHint ? "Ẩn gợi ý" : "Xem gợi ý ngữ pháp"}</span>
            </button>
          )}
        </div>

        {/* Prompt Vietnamese text */}
        <h3 className="text-xl sm:text-2xl font-black text-[#231917] tracking-tight leading-snug">
          &ldquo;{currentChallenge.promptVi}&rdquo;
        </h3>

        {/* Optional Hint Dropdown Box */}
        {showHint && (currentChallenge.grammarPattern || currentChallenge.grammarStructure) && (
          <div className="mt-3 p-3 bg-[#FFF0ED] border border-[#F9CDC5] rounded-xl text-left text-xs font-bold text-[#C65D4B] space-y-2 animate-fadeIn">
            <div className="flex items-center gap-1.5 font-black text-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              <span>GỢI Ý CÔNG THỨC NGỮ PHÁP:</span>
            </div>
            <GrammarFormulaViewer
              structure={currentChallenge.grammarStructure}
              pattern={currentChallenge.grammarPattern}
              compact
            />
          </div>
        )}
      </div>

      {/* Selected Answer Slot Dropzone */}
      <div className="mb-5 relative z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-black text-[#8B6F5A] uppercase tracking-wider flex items-center gap-1.5">
            <span>🐾</span>
            <span>Khu Vực Ghép Câu Của Bạn:</span>
          </span>

          {userOrderedBlocks.length > 0 && status === "IDLE" && (
            <button
              type="button"
              onClick={() => speakJapaneseText(userOrderedBlocks.map((b) => b.text).join(" "))}
              className="text-xs font-bold text-[#C65D4B] hover:underline flex items-center gap-1 cursor-pointer"
              title="Nghe phát âm đoạn vừa ghép"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Nghe thử</span>
            </button>
          )}
        </div>

        <div className="min-h-[76px] p-3.5 bg-[#FAF3EB] rounded-2xl border-2 border-dashed border-[#C65D4B]/40 flex flex-wrap gap-2.5 items-center justify-start shadow-inner transition-colors">
          {userOrderedBlocks.length === 0 ? (
            <span className="text-[#A08E84] text-xs font-bold italic px-2">
              Nhấn vào các thẻ từ bên dưới để xếp theo đúng thứ tự cú pháp...
            </span>
          ) : (
            userOrderedBlocks.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleRemoveWord(item)}
                disabled={status !== "IDLE"}
                className="px-4 py-2.5 bg-gradient-to-br from-[#C65D4B] to-[#B04F3F] text-white font-black text-sm sm:text-base rounded-xl shadow-md hover:scale-105 active:scale-95 transition-all flex items-center gap-2 cursor-pointer border border-white/20 font-jp"
              >
                <JapaneseFuriganaText text={item.text} />
              </button>
            ))
          )}
        </div>
      </div>

      {/* Available Word Blocks Pool */}
      <div className="mb-6 relative z-10">
        <span className="text-xs font-black text-[#8B6F5A] uppercase tracking-wider block mb-2">
          🧩 CÁC THẺ TỪ XÁO TRỘN:
        </span>
        <div className="flex flex-wrap gap-2.5">
          {availableBlocks.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectWord(item)}
              disabled={status !== "IDLE"}
              className="px-4 py-2.5 bg-white border-2 border-[#E5D7C7] hover:border-[#C65D4B] text-[#231917] font-black text-sm sm:text-base rounded-xl shadow-xs hover:shadow-md transition-all hover:scale-105 active:scale-95 cursor-pointer font-jp"
            >
              <JapaneseFuriganaText text={item.text} />
            </button>
          ))}
        </div>
      </div>

      {/* Correct / Wrong Feedback Banners */}
      {status === "CORRECT" && (
        <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 font-extrabold mb-5 flex items-center justify-between gap-3 shadow-2xs relative z-10 animate-fadeIn">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="text-sm font-black text-emerald-950">Chính xác 100%! Bạn ghép câu rất chuẩn. 🎉 (+1 điểm)</p>
              <p className="text-xs font-bold text-emerald-700">Mẫu câu: {targetBlocks.join(" ")}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => speakJapaneseText(targetBlocks.join(" "))}
            className="p-2 bg-emerald-100 hover:bg-emerald-200 rounded-xl text-emerald-800 transition-colors cursor-pointer shrink-0"
            title="Nghe giọng đọc chuẩn"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {status === "WRONG" && (
        <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-900 mb-5 relative z-10 shadow-2xs animate-fadeIn space-y-1.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-black text-rose-950">
              <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <span>Chưa chính xác thứ tự!</span>
            </div>
            <button
              type="button"
              onClick={() => speakJapaneseText(targetBlocks.join(" "))}
              className="p-1.5 bg-rose-100 hover:bg-rose-200 rounded-xl text-rose-800 transition-colors cursor-pointer shrink-0 text-xs font-bold flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Nghe câu đúng</span>
            </button>
          </div>
          <p className="text-xs text-rose-800 font-bold">
            Đáp án mẫu: <span className="font-mono text-sm font-black text-[#C65D4B] bg-white px-2.5 py-0.5 rounded-lg border border-rose-200 inline-block font-jp">{targetBlocks.join(" ")}</span>
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 relative z-10">
        {status === "IDLE" ? (
          <button
            type="button"
            onClick={handleCheckAnswer}
            disabled={userOrderedBlocks.length === 0}
            className={`px-8 py-3.5 rounded-2xl font-black text-xs sm:text-sm transition-all shadow-md cursor-pointer ${
              userOrderedBlocks.length > 0
                ? "bg-gradient-to-r from-[#C65D4B] via-[#E0533C] to-[#C65D4B] hover:brightness-110 text-white shadow-[#C65D4B]/30 hover:scale-105 active:scale-95"
                : "bg-[#E5D7C7] text-[#9A8B80] cursor-not-allowed shadow-none"
            }`}
          >
            KIỂM TRA CÂU
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNextChallenge}
            className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#C65D4B] via-[#E0533C] to-[#C65D4B] hover:brightness-110 text-white font-black text-xs sm:text-sm rounded-2xl shadow-lg shadow-[#C65D4B]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            <span>{currentIdx + 1 < challenges.length ? "THỬ THÁCH TIẾP theo" : "XEM KẾT QUẢ GAME"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
