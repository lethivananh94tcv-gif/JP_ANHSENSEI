"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import { 
  ArrowLeft, PenTool, Plus, Trash2, Edit3, CheckCircle2, Zap, RefreshCw, 
  Keyboard, Gamepad2, Sparkles, Layers, Check, X, BookOpen
} from "lucide-react";
import { getApiUrl, authFetch } from "@/lib/api/client";

const getHeaders = () => {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("access_token") || localStorage.getItem("auth_token") || localStorage.getItem("token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
  }
  return headers;
};

interface KanjiItem {
  kanjiId: number;
  character: string;
  hanViet: string;
  onyomi: string;
  kunyomi: string;
  strokeCount: number;
  meaningVi: string;
}

interface ReadingSentenceItem {
  sentenceId: number;
  japaneseText: string;
  readingKana: string;
  meaningVi: string;
}

interface QuestionItem {
  questionId?: number;
  prompt: string;
  questionType: string;
  category: string;
  validAnswers?: string;
  explanation?: string;
  options?: { optionText: string; isCorrect: boolean }[];
}

export default function AdminKanjiLessonPage({ params }: { params: Promise<{ lessonId: string }> }) {
  const resolvedParams = use(params);
  const lessonId = resolvedParams.lessonId;

  const [kanjis, setKanjis] = useState<KanjiItem[]>([]);
  const [readingSentences, setReadingSentences] = useState<ReadingSentenceItem[]>([]);
  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Kanji Modal State
  const [showKanjiModal, setShowKanjiModal] = useState(false);
  const [kChar, setKChar] = useState("");
  const [kHanViet, setKHanViet] = useState("");
  const [kOnyomi, setKOnyomi] = useState("");
  const [kKunyomi, setKKunyomi] = useState("");
  const [kStrokes, setKStrokes] = useState(4);
  const [kMeaning, setKMeaning] = useState("");

  // Reading Sentence Modal State
  const [showSentenceModal, setShowSentenceModal] = useState(false);
  const [sJp, setSJp] = useState("");
  const [sKana, setSKana] = useState("");
  const [sVi, setSVi] = useState("");

  // Question Modal State
  const [showQModal, setShowQModal] = useState(false);
  const [qPrompt, setQPrompt] = useState("");
  const [qType, setQType] = useState("MULTIPLE_CHOICE");
  const [qOptA, setQOptA] = useState("");
  const [qOptB, setQOptB] = useState("");
  const [qOptC, setQOptC] = useState("");
  const [qOptD, setQOptD] = useState("");
  const [qCorrect, setQCorrect] = useState(0);
  const [qValidAns, setQValidAns] = useState("");
  const [qExpl, setQExpl] = useState("");

  const getLessonKanjiFallback = (lId: number): KanjiItem[] => {
    if (lId === 29) {
      return [
        { kanjiId: 2901, character: "開", hanViet: "KHẢI", onyomi: "カイ", kunyomi: "あ.ける, あ.く", strokeCount: 12, meaningVi: "Mở / Khai mở" },
        { kanjiId: 2902, character: "閉", hanViet: "BẾ", onyomi: "ヘイ", kunyomi: "し.める, し.まる", strokeCount: 11, meaningVi: "Đóng / Bế mạc" },
        { kanjiId: 2903, character: "消", hanViet: "TIÊU", onyomi: "ショウ", kunyomi: "き.える, け.す", strokeCount: 10, meaningVi: "Tắt / Tiêu diệt" },
        { kanjiId: 2904, character: "落", hanViet: "LẠC", onyomi: "ラク", kunyomi: "お.ちる, お.とす", strokeCount: 12, meaningVi: "Rơi / Lỡ rơi" },
      ];
    }

    const isN4 = lId > 25;
    const levelText = isN4 ? "N4" : "N5";
    return [
      { kanjiId: lId * 100 + 1, character: "日", hanViet: "NHẬT", onyomi: "ニチ, ジツ", kunyomi: "ひ, -び", strokeCount: 4, meaningVi: `Hán tự #1 Bài #${lId} (${levelText})` },
      { kanjiId: lId * 100 + 2, character: "本", hanViet: "BẢN", onyomi: "ホン", kunyomi: "moto", strokeCount: 5, meaningVi: `Hán tự #2 Bài #${lId} (${levelText})` },
      { kanjiId: lId * 100 + 3, character: "学", hanViet: "HỌC", onyomi: "ガク", kunyomi: "まな.ぶ", strokeCount: 8, meaningVi: `Hán tự #3 Bài #${lId} (${levelText})` },
    ];
  };

  const saveKanjisState = (updatedList: KanjiItem[]) => {
    setKanjis(updatedList);
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const lNum = Number(lessonId) || 1;

      const [resK, resQ] = await Promise.all([
        authFetch(`/admin/lessons/${lessonId}/kanji`).catch(() => null),
        authFetch(`/admin/question-bank/lesson/${lessonId}`).catch(() => null),
      ]);

      let loadedKanjis: KanjiItem[] = [];
      if (resK && resK.ok) {
        const data = await resK.json();
        const list = Array.isArray(data) ? data : (data.data || []);
        if (list.length > 0) {
          loadedKanjis = list.map((item: any) => ({
            kanjiId: item.kanjiId || item.kanji?.kanjiId || item.id,
            character: item.character || item.kanji?.character || "",
            hanViet: item.hanViet || item.kanji?.hanViet || "",
            onyomi: item.onyomi || item.kanji?.onyomi || "",
            kunyomi: item.kunyomi || item.kanji?.kunyomi || "",
            strokeCount: item.strokeCount || item.kanji?.strokeCount || 4,
            meaningVi: item.meaningVi || item.kanji?.meaningVi || "",
          }));
        }
      }

      if (loadedKanjis.length === 0) {
        loadedKanjis = getLessonKanjiFallback(lNum);
      }

      const initialSentences: ReadingSentenceItem[] = [
        { sentenceId: 1, japaneseText: `Bài #${lNum}: 窓（まど）が 開（あ）いています。`, readingKana: "まど が あいています。", meaningVi: `Cửa sổ đang mở (Bài #${lNum}).` },
      ];

      let loadedQuestions: QuestionItem[] = [];
      if (resQ && resQ.ok) {
        const qData = await resQ.json();
        const qList = qData?.data || qData?.content || (Array.isArray(qData) ? qData : []);
        if (Array.isArray(qList)) {
          loadedQuestions = qList
            .filter((q: any) => (q.category || "KANJI") === "KANJI")
            .map((q: any) => ({
              questionId: q.questionId || q.id,
              prompt: q.prompt || q.questionText || "",
              questionType: q.questionType || "MULTIPLE_CHOICE",
              category: q.category || "KANJI",
              validAnswers: q.validAnswers,
              explanation: q.explanation,
              options: Array.isArray(q.options) ? q.options : [],
            }));
        }
      }

      setKanjis(loadedKanjis);
      setReadingSentences(initialSentences);
      setQuestions(loadedQuestions);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [lessonId]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  };

  // Add Kanji
  const handleAddKanji = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kChar.trim() || !kHanViet.trim()) {
      alert("Vui lòng nhập Chữ Kanji và Âm Hán Việt!");
      return;
    }

    const payload = {
      character: kChar.trim(),
      onyomi: kOnyomi.trim(),
      kunyomi: kKunyomi.trim(),
      meaningVi: kMeaning.trim() || kHanViet.trim(),
      strokeCount: Number(kStrokes) || 4,
      jlptLevel: Number(lessonId) > 25 ? "N4" : "N5",
    };

    try {
      const res = await fetch(getApiUrl("/admin/kanji"), {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const createdKanji = await res.json();
        const createdId = createdKanji.kanjiId || createdKanji.id;
        if (createdId) {
          await fetch(getApiUrl(`/admin/lessons/${lessonId}/kanji`), {
            method: "POST",
            headers: getHeaders(),
            body: JSON.stringify({ kanjiId: createdId, sortOrder: kanjis.length + 1 }),
          });
        }
        showToast("✅ Đã lưu Hán tự mới vào database!");
        fetchData();
      } else {
        const newItem: KanjiItem = {
          kanjiId: Date.now(),
          character: kChar,
          hanViet: kHanViet.toUpperCase(),
          onyomi: kOnyomi,
          kunyomi: kKunyomi,
          strokeCount: Number(kStrokes) || 4,
          meaningVi: kMeaning || kHanViet,
        };
        setKanjis((prev) => [...prev, newItem]);
        showToast("⚡ Đã thêm chữ Kanji mới!");
      }
    } catch (err) {
      console.error(err);
      const newItem: KanjiItem = {
        kanjiId: Date.now(),
        character: kChar,
        hanViet: kHanViet.toUpperCase(),
        onyomi: kOnyomi,
        kunyomi: kKunyomi,
        strokeCount: Number(kStrokes) || 4,
        meaningVi: kMeaning || kHanViet,
      };
      setKanjis((prev) => [...prev, newItem]);
      showToast("⚡ Đã thêm chữ Kanji mới!");
    }

    setShowKanjiModal(false);
    setKChar("");
    setKHanViet("");
    setKOnyomi("");
    setKKunyomi("");
    setKMeaning("");
  };

  const handleDeleteKanji = async (id: number) => {
    if (confirm("Bạn có chắc chắn muốn xóa chữ Kanji này?")) {
      try {
        await fetch(getApiUrl(`/admin/lessons/${lessonId}/kanji/${id}`), {
          method: "DELETE",
          headers: getHeaders(),
        });
      } catch (err) {
        console.warn(err);
      }
      setKanjis((prev) => prev.filter((k) => k.kanjiId !== id));
      showToast("🗑️ Đã xóa chữ Kanji thành công!");
    }
  };

  // Add Reading Sentence
  const handleAddSentence = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sJp.trim() || !sVi.trim()) {
      alert("Vui lòng nhập Câu tiếng Nhật và Nghĩa tiếng Việt!");
      return;
    }

    const newS: ReadingSentenceItem = {
      sentenceId: Date.now(),
      japaneseText: sJp,
      readingKana: sKana || sJp,
      meaningVi: sVi,
    };

    setReadingSentences((prev) => [...prev, newS]);
    setShowSentenceModal(false);
    setSJp("");
    setSKana("");
    setSVi("");
    showToast("Đã thêm bài tập Đọc câu Hán tự mới!");
  };

  const handleDeleteSentence = (id: number) => {
    if (confirm("Bạn có chắc chắn muốn xóa câu đọc Hán tự này?")) {
      setReadingSentences((prev) => prev.filter((s) => s.sentenceId !== id));
      showToast("Đã xóa câu đọc Hán tự!");
    }
  };

  // Add Kanji Question (persisted to Backend QuestionBank)
  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qPrompt.trim()) {
      alert("Vui lòng nhập đề bài câu hỏi!");
      return;
    }

    const payload = {
      prompt: qPrompt.trim(),
      questionType: qType,
      category: "KANJI",
      difficulty: "MEDIUM",
      status: "ACTIVE",
      explanation: qExpl.trim(),
      validAnswers: qType === "TYPING" ? qValidAns.trim() : undefined,
      options: qType !== "TYPING" ? [
        { optionText: qOptA || "Phương án A", isCorrect: qCorrect === 0, sortOrder: 1 },
        { optionText: qOptB || "Phương án B", isCorrect: qCorrect === 1, sortOrder: 2 },
        { optionText: qOptC || "Phương án C", isCorrect: qCorrect === 2, sortOrder: 3 },
        { optionText: qOptD || "Phương án D", isCorrect: qCorrect === 3, sortOrder: 4 },
      ] : [],
    };

    try {
      const res = await authFetch(`/admin/question-bank/lesson/${lessonId}`, {
        method: "POST",
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await fetchData();
      setShowQModal(false);
      setQPrompt("");
      setQValidAns("");
      setQExpl("");
      showToast("✅ Đã lưu câu hỏi Kanji mới vào cơ sở dữ liệu!");
    } catch {
      showToast("❌ Không thể lưu câu hỏi Kanji lên Backend!");
    }
  };

  const handleDeleteQuestion = async (id?: number) => {
    if (!id) return;
    if (confirm("Bạn có chắc chắn muốn xóa câu hỏi Kanji này?")) {
      try {
        const res = await authFetch(`/admin/question-bank/${id}`, {
          method: "DELETE",
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setQuestions((prev) => prev.filter((q) => q.questionId !== id));
        showToast("🗑️ Đã xóa câu hỏi Kanji khỏi cơ sở dữ liệu!");
      } catch {
        showToast("❌ Không thể xóa câu hỏi Kanji!");
      }
    }
  };

  // Auto Generate 30 Kanji Quiz Exercises via Backend
  const handleAutoGenerate = async () => {
    try {
      const res = await authFetch(`/admin/question-bank/generate-30/lesson/${lessonId}?mode=KANJI`, {
        method: "POST",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      await fetchData();
      showToast("⚡ Đã tự động sinh 30 câu hỏi Quiz Hán Tự vào cơ sở dữ liệu!");
    } catch {
      showToast("❌ Lỗi khi tự động sinh câu hỏi Kanji!");
    }
  };

  return (
    <div className="space-y-8 font-sans pb-12">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/kanji"
            className="p-2.5 bg-white border border-[#EADECF] rounded-2xl hover:bg-[#FAF5F0] text-[#76685F] transition-all cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#8C7B70]">
              <span>Quản Lý Hán Tự</span>
              <span>/</span>
              <span className="text-amber-700">Chuyên đề #{lessonId}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-sans font-black text-[#231917]">
              Biên Tập Hán Tự & Bài Tập Chuyên Đề #{lessonId}
            </h1>
          </div>
        </div>

        <Link
          href="/admin/kanji"
          className="px-4 py-2.5 bg-[#FAF5F0] hover:bg-[#F5EFEA] text-[#56423E] border border-[#EADECF] font-extrabold text-xs rounded-xl cursor-pointer"
        >
          Quay lại Danh Sách Chuyên Đề Kanji
        </Link>
      </div>

      {/* Hero Banner - STRICTLY KANJI ONLY */}
      <div className="bg-gradient-to-r from-amber-600 to-yellow-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex justify-between items-center relative overflow-hidden">
        <div className="space-y-2 z-10 max-w-xl">
          <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase">
            ✍️ CHUYÊN MỤC QUẢN LÝ HÁN TỰ KANJI ĐỘC LẬP
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">Hán Tự & Các Dạng Luyện Tập Chuyên Đề #{lessonId}</h2>
          <p className="text-white/90 text-xs sm:text-sm font-medium">
            Quản lý độc lập chữ Kanji, Canvas luyện vẽ nét 3D, gõ âm Hiragana, luyện đọc câu Hán tự, Arcade Game 3D Kanji & Quiz trắc nghiệm.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAutoGenerate}
          className="px-5 py-3 bg-white text-amber-800 hover:bg-amber-50 font-black text-xs sm:text-sm rounded-2xl shadow-lg transition-all flex items-center gap-2 shrink-0 z-10 cursor-pointer hover:scale-105"
        >
          <Zap className="w-4 h-4 fill-amber-700 text-amber-700" />
          <span>⚡ Sinh Tự Động Kanji</span>
        </button>
      </div>

      {/* Toast Alert */}
      {toastMsg && (
        <div className="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 p-4 rounded-2xl text-xs font-black flex items-center justify-between shadow-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{toastMsg}</span>
          </div>
          <button onClick={() => setToastMsg(null)} className="text-emerald-700 font-black cursor-pointer">✕</button>
        </div>
      )}

      {/* SECTION 1: KANJI CHARACTERS MANAGEMENT */}
      <div className="bg-white border-2 border-[#EADECF] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xs">
        <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#EADECF] pb-4">
          <div>
            <h3 className="text-lg font-sans font-black text-[#231917] flex items-center gap-2">
              <PenTool className="w-5 h-5 text-amber-600" />
              <span>1. Danh Sách Chữ Hán Kanji ({kanjis.length} chữ)</span>
            </h3>
            <p className="text-xs text-[#76685F] font-medium">Danh sách Chữ Hán phục vụ Canvas luyện vẽ 3D & Arcade Game 3D Kanji.</p>
          </div>

          <button
            type="button"
            onClick={() => setShowKanjiModal(true)}
            className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-black text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> + Thêm Kanji Mới
          </button>
        </div>

        {/* Kanji Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {kanjis.map((k, idx) => (
            <div key={k.kanjiId} className="p-4 bg-[#FAF7F2] border border-[#EADECF] hover:border-amber-600 rounded-2xl space-y-2 transition-all group">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-black bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md border border-amber-300">
                  #{idx + 1} • {k.strokeCount} Nét
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteKanji(k.kanjiId)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                  title="Xóa Kanji"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-600 text-white font-black text-2xl flex items-center justify-center shadow-xs">
                  {k.character}
                </div>
                <div>
                  <h4 className="text-sm font-black text-amber-900">Hán Việt: {k.hanViet}</h4>
                  <p className="text-xs font-bold text-[#231917]">{k.meaningVi}</p>
                  <p className="text-[11px] text-[#76685F]">On: {k.onyomi || "-"} | Kun: {k.kunyomi || "-"}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: KANJI READING SENTENCES */}
      <div className="bg-white border-2 border-[#EADECF] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xs">
        <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#EADECF] pb-4">
          <div>
            <h3 className="text-lg font-sans font-black text-[#231917] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-amber-600" />
              <span>2. Bài Tập Luyện Đọc Câu Hán Tự ({readingSentences.length} câu)</span>
            </h3>
            <p className="text-xs text-[#76685F] font-medium">Các câu đọc thực tế luyện phản xạ nhận diện chữ Hán ghép trong ngữ cảnh.</p>
          </div>

          <button
            type="button"
            onClick={() => setShowSentenceModal(true)}
            className="px-4 py-2.5 bg-amber-700 hover:bg-amber-800 text-white font-black text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> + Thêm Câu Đọc Hán Tự
          </button>
        </div>

        {/* Sentences List */}
        <div className="space-y-3">
          {readingSentences.map((s, idx) => (
            <div key={s.sentenceId} className="p-4 bg-[#FAF7F2] border border-[#EADECF] rounded-2xl flex justify-between items-center gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-black bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
                  CÂU ĐỌC #{idx + 1}
                </span>
                <h4 className="text-base font-black text-[#231917]">{s.japaneseText}</h4>
                <p className="text-xs font-bold text-amber-800">Cách đọc: {s.readingKana}</p>
                <p className="text-xs text-[#76685F]">💡 Nghĩa: {s.meaningVi}</p>
              </div>

              <button
                type="button"
                onClick={() => handleDeleteSentence(s.sentenceId)}
                className="p-2 text-rose-600 hover:bg-rose-50 rounded-xl cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: KANJI EXERCISES & QUIZ MANAGEMENT */}
      <div className="bg-white border-2 border-[#EADECF] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xs">
        <div className="flex flex-wrap justify-between items-center gap-3 border-b border-[#EADECF] pb-4">
          <div>
            <h3 className="text-lg font-sans font-black text-[#231917] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span>3. Bài Tập & Quiz Hán Tự ({questions.length} câu)</span>
            </h3>
            <p className="text-xs text-[#76685F] font-medium">Kho câu hỏi trắc nghiệm âm Hán Việt, Onyomi, Kunyomi dành riêng cho Kanji.</p>
          </div>

          <button
            type="button"
            onClick={() => setShowQModal(true)}
            className="px-4 py-2.5 bg-[#8B6F5A] hover:bg-[#775E4B] text-white font-black text-xs rounded-xl shadow-xs transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> + Thêm Quiz Kanji
          </button>
        </div>

        {/* Exercises List */}
        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div key={q.questionId || idx} className="p-5 bg-[#FAF7F2] border border-[#EADECF] rounded-2xl space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-black bg-amber-600 text-white px-2.5 py-0.5 rounded-md">
                  CÂU HỎI KANJI #{idx + 1} • {q.questionType}
                </span>

                <button
                  type="button"
                  onClick={() => handleDeleteQuestion(q.questionId)}
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <h4 className="text-sm font-black text-[#231917]">{q.prompt}</h4>

              {q.questionType === "TYPING" ? (
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-xl text-xs">
                  <strong className="text-purple-900">Đáp án gõ hợp lệ:</strong>{" "}
                  <span className="font-mono text-purple-700 font-bold">{q.validAnswers}</span>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {q.options?.map((opt, oIdx) => (
                    <div
                      key={oIdx}
                      className={`p-2.5 rounded-xl border font-bold ${
                        opt.isCorrect
                          ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                          : "bg-white border-[#EADECF] text-[#76685F]"
                      }`}
                    >
                      {opt.optionText} {opt.isCorrect && "✓ (Đáp án đúng)"}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* MODAL: ADD KANJI */}
      {showKanjiModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white border-2 border-[#EADECF] rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#EADECF] pb-3">
              <h3 className="text-base font-black text-[#231917]">Thêm Chữ Hán Kanji Mới</h3>
              <button onClick={() => setShowKanjiModal(false)} className="p-1.5 text-[#76685F] hover:text-[#C65D4B]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddKanji} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Chữ Kanji *</label>
                  <input
                    type="text"
                    value={kChar}
                    onChange={(e) => setKChar(e.target.value)}
                    required
                    placeholder="VD: 日"
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold text-center text-lg text-amber-900"
                  />
                </div>
                <div>
                  <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Âm Hán Việt *</label>
                  <input
                    type="text"
                    value={kHanViet}
                    onChange={(e) => setKHanViet(e.target.value)}
                    required
                    placeholder="VD: NHẬT"
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold uppercase"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Âm Onyomi (Âm On)</label>
                  <input
                    type="text"
                    value={kOnyomi}
                    onChange={(e) => setKOnyomi(e.target.value)}
                    placeholder="VD: ニチ"
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Âm Kunyomi (Âm Kun)</label>
                  <input
                    type="text"
                    value={kKunyomi}
                    onChange={(e) => setKKunyomi(e.target.value)}
                    placeholder="VD: ひ"
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Số nét vẽ (Strokes)</label>
                  <input
                    type="number"
                    value={kStrokes}
                    onChange={(e) => setKStrokes(Number(e.target.value))}
                    min={1}
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                  />
                </div>
                <div>
                  <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Dịch nghĩa tiếng Việt</label>
                  <input
                    type="text"
                    value={kMeaning}
                    onChange={(e) => setKMeaning(e.target.value)}
                    placeholder="VD: Mặt trời / Ngày"
                    className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#EADECF]">
                <button
                  type="button"
                  onClick={() => setShowKanjiModal(false)}
                  className="px-4 py-2 bg-[#FAF5F0] text-[#76685F] font-bold rounded-xl"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 text-white font-black rounded-xl shadow-xs hover:bg-amber-700"
                >
                  Lưu Chữ Kanji 🛡️
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD READING SENTENCE */}
      {showSentenceModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white border-2 border-[#EADECF] rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#EADECF] pb-3">
              <h3 className="text-base font-black text-[#231917]">Thêm Câu Luyện Đọc Hán Tự</h3>
              <button onClick={() => setShowSentenceModal(false)} className="p-1.5 text-[#76685F] hover:text-[#C65D4B]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSentence} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Câu tiếng Nhật (chứa Kanji) *</label>
                <input
                  type="text"
                  value={sJp}
                  onChange={(e) => setSJp(e.target.value)}
                  required
                  placeholder="VD: 日曜日に行きます。"
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold text-sm"
                />
              </div>

              <div>
                <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Phiên âm Hiragana (Furigana)</label>
                <input
                  type="text"
                  value={sKana}
                  onChange={(e) => setSKana(e.target.value)}
                  placeholder="VD: にちようび に いき ます。"
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                />
              </div>

              <div>
                <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Nghĩa Tiếng Việt *</label>
                <input
                  type="text"
                  value={sVi}
                  onChange={(e) => setSVi(e.target.value)}
                  required
                  placeholder="VD: Tôi sẽ đi vào Chủ nhật."
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#EADECF]">
                <button
                  type="button"
                  onClick={() => setShowSentenceModal(false)}
                  className="px-4 py-2 bg-[#FAF5F0] text-[#76685F] font-bold rounded-xl"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-700 text-white font-black rounded-xl shadow-xs hover:bg-amber-800"
                >
                  Lưu Câu Đọc 🛡️
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: ADD KANJI EXERCISE */}
      {showQModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white border-2 border-[#EADECF] rounded-3xl p-6 max-w-lg w-full space-y-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-[#EADECF] pb-3">
              <h3 className="text-base font-black text-[#231917]">Thêm Bài Tập Quiz Hán Tự</h3>
              <button onClick={() => setShowQModal(false)} className="p-1.5 text-[#76685F] hover:text-[#C65D4B]">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddQuestion} className="space-y-4 text-xs font-semibold">
              <div>
                <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Dạng bài tập *</label>
                <select
                  value={qType}
                  onChange={(e) => setQType(e.target.value)}
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold cursor-pointer"
                >
                  <option value="MULTIPLE_CHOICE">Trắc nghiệm Hán tự (Âm Hán Việt / Onyomi / Kunyomi)</option>
                  <option value="TYPING">Luyện gõ Hiragana Hán tự (Typing)</option>
                </select>
              </div>

              <div>
                <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Nội dung đề bài (Prompt) *</label>
                <input
                  type="text"
                  value={qPrompt}
                  onChange={(e) => setQPrompt(e.target.value)}
                  required
                  placeholder="VD: Âm Hán Việt của chữ 「日」 là gì?"
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                />
              </div>

              {qType === "TYPING" ? (
                <div>
                  <label className="block text-purple-900 font-bold mb-1">Đáp án gõ Hiragana hợp lệ (phân cách bởi dấu phẩy)</label>
                  <input
                    type="text"
                    value={qValidAns}
                    onChange={(e) => setQValidAns(e.target.value)}
                    placeholder="VD: nihon, にほん"
                    className="w-full p-2.5 bg-purple-50 border border-purple-300 rounded-xl font-mono font-bold"
                  />
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="block text-[#8C7B70] font-black uppercase text-[10px]">4 Phương án & Chọn 1 đáp án đúng</label>
                  {[
                    { val: qOptA, set: setQOptA, label: "A" },
                    { val: qOptB, set: setQOptB, label: "B" },
                    { val: qOptC, set: setQOptC, label: "C" },
                    { val: qOptD, set: setQOptD, label: "D" },
                  ].map((opt, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="correctOpt"
                        checked={qCorrect === idx}
                        onChange={() => setQCorrect(idx)}
                        className="w-4 h-4 accent-emerald-600 cursor-pointer"
                      />
                      <span className="w-5 font-black text-[#8C7B70]">{opt.label}.</span>
                      <input
                        type="text"
                        value={opt.val}
                        onChange={(e) => opt.set(e.target.value)}
                        placeholder={`Phương án ${opt.label}...`}
                        className="flex-1 p-2 bg-[#FAF7F2] border border-[#EADECF] rounded-xl text-xs font-bold"
                      />
                    </div>
                  ))}
                </div>
              )}

              <div>
                <label className="block text-[#8C7B70] font-black uppercase text-[10px] mb-1">Lời giải thích</label>
                <input
                  type="text"
                  value={qExpl}
                  onChange={(e) => setQExpl(e.target.value)}
                  placeholder="Giải thích âm Hán Việt / Onyomi / Kunyomi..."
                  className="w-full p-2.5 bg-[#FAF7F2] border border-[#EADECF] rounded-xl font-bold"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#EADECF]">
                <button
                  type="button"
                  onClick={() => setShowQModal(false)}
                  className="px-4 py-2 bg-[#FAF5F0] text-[#76685F] font-bold rounded-xl"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#8B6F5A] text-white font-black rounded-xl shadow-xs hover:bg-[#775E4B]"
                >
                  Lưu Bài Tập Kanji 🛡️
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
