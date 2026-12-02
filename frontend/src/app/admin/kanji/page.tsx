"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { PenTool, ArrowRight, Zap, RefreshCw, CheckCircle2, Upload } from "lucide-react";
import { getApiUrl, getAuthHeaders, authFetch } from "@/lib/api/client";

interface KanjiLessonItem {
  lessonId: number;
  sortOrder: number;
  title: string;
  levelCode: string;
  totalKanji: number;
  totalReadingSentences: number;
  totalQuizQuestions: number;
  status: "PUBLISHED" | "DRAFT";
}

export default function AdminKanjiPage() {
  const [lessons, setLessons] = useState<KanjiLessonItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"ALL" | "N5" | "N4" | "N3">("ALL");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const fetchKanjiLessons = async () => {
    try {
      setLoading(true);
      const res = await authFetch("/admin/question-bank/summary-all");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      const data = json.data || json;
      if (Array.isArray(data)) {
        const list: KanjiLessonItem[] = data.map((item: any) => ({
          lessonId: item.lessonId,
          sortOrder: item.sortOrder || item.lessonId,
          title: item.title || `Bài ${item.lessonId}: Chuyên đề Hán Tự ${item.levelCode || "N5"}`,
          levelCode: item.levelCode || (item.lessonId > 50 ? "N3" : item.lessonId > 25 ? "N4" : "N5"),
          totalKanji: item.totalKanji || 20,
          totalReadingSentences: item.totalReadingSentences || 15,
          totalQuizQuestions: item.totalQuestions || 30,
          status: (item.quizStatus === "PUBLISHED" || item.status === "PUBLISHED") ? "PUBLISHED" : "DRAFT",
        }));
        setLessons(list);
      }
    } catch (e) {
      console.warn("Lỗi tải danh sách bài học Kanji:", e);
      setToastMessage("⚠️ Không thể tải danh sách chuyên đề Kanji từ Backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKanjiLessons();
  }, []);

  const handleAutoGenerateKanji = async (lessonId: number) => {
    try {
      const res = await fetch(getApiUrl(`/admin/question-bank/generate-30/lesson/${lessonId}?mode=KANJI`), {
        method: "POST",
        headers: getAuthHeaders(),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setToastMessage(`⚡ Đã sinh 30 câu hỏi Quiz Hán Tự cho Bài #${lessonId}!`);
      fetchKanjiLessons();
    } catch (e) {
      setToastMessage(`❌ Lỗi khi sinh câu hỏi Kanji cho Bài #${lessonId}!`);
    }
    setTimeout(() => setToastMessage(null), 4000);
  };

  const filtered = lessons.filter((l) => {
    if (activeTab === "N5") return l.levelCode === "N5";
    if (activeTab === "N4") return l.levelCode === "N4";
    if (activeTab === "N3") return l.levelCode === "N3";
    return true;
  });

  return (
    <div className="space-y-6 font-sans">
      {/* Compact Page Header */}
      <div className="bg-white border border-[#EADECF] p-5 sm:p-6 rounded-2xl shadow-2xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 flex items-center justify-center shrink-0">
            <PenTool className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#231917] tracking-tight">
              Quản Lý Hán Tự (Kanji)
            </h1>
            <p className="text-xs text-[#76685F] font-medium">
              Danh sách chuyên đề Hán tự N5 – N3 và bài tập luyện viết, đọc, quiz.
            </p>
          </div>
        </div>

        <Link
          href="/admin/import"
          className="px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>Import Excel</span>
        </Link>
      </div>

      {/* Toast Alert */}
      {toastMessage && (
        <div className="bg-emerald-50 border-2 border-emerald-300 text-emerald-900 p-4 rounded-2xl text-xs font-black flex items-center justify-between shadow-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{toastMessage}</span>
          </div>
          <button onClick={() => setToastMessage(null)} className="text-emerald-700 hover:text-emerald-900 font-black cursor-pointer">✕</button>
        </div>
      )}

      {/* Filter Navigation Bar */}
      <div className="bg-white border-2 border-[#EADECF] p-2 rounded-2xl flex flex-wrap items-center justify-between shadow-2xs gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {["ALL", "N5", "N4", "N3"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-5 py-2.5 rounded-xl font-black text-xs transition-all cursor-pointer ${
                activeTab === tab
                  ? "bg-amber-600 text-white shadow-sm"
                  : "text-[#76685F] hover:text-[#231917] hover:bg-[#FAF5F0]"
              }`}
            >
              {tab === "ALL"
                ? `Tất cả (${lessons.length})`
                : tab === "N5"
                ? "Trình độ N5 (Bài 1 ➔ 25)"
                : tab === "N4"
                ? "Trình độ N4 (Bài 26 ➔ 50)"
                : "Trình độ N3 (Bài 51 ➔ 65)"}
            </button>
          ))}
        </div>

        <span className="text-xs font-bold text-[#8C7B70] px-3">
          Đang hiển thị {filtered.length} chuyên đề Hán tự
        </span>
      </div>

      {/* Lesson Cards Grid */}
      {loading ? (
        <div className="text-center py-20 text-[#76685F] font-bold">
          <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-amber-600" />
          Đang tải danh sách Chuyên đề Hán Tự...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.lessonId}
              className="bg-white border-2 border-[#EADECF] hover:border-amber-600 rounded-3xl p-6 shadow-2xs hover:shadow-xl transition-all flex flex-col justify-between space-y-5 group"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="bg-amber-50 text-amber-800 font-black text-xs px-3.5 py-1 rounded-full border border-amber-200">
                    {item.levelCode} • Chuyên đề Kanji #{item.lessonId}
                  </span>
                  <span className="text-[10px] font-black bg-emerald-50 text-emerald-800 border border-emerald-300 px-3 py-1 rounded-full">
                    🟢 ĐÃ XUẤT BẢN
                  </span>
                </div>

                <h3 className="text-base font-sans font-black text-[#231917] leading-snug group-hover:text-amber-700 transition-colors">
                  {item.title}
                </h3>

                <div className="grid grid-cols-3 gap-2 bg-[#FAF7F2] border border-[#EADECF] p-3 rounded-2xl text-center text-xs">
                  <div>
                    <span className="text-[10px] font-bold text-[#8C7B70] block uppercase">Chữ Hán</span>
                    <strong className="text-base font-black text-amber-700">{item.totalKanji} Kanji</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#8C7B70] block uppercase">Đọc Câu</span>
                    <strong className="text-base font-black text-[#231917]">{item.totalReadingSentences} Câu</strong>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-emerald-800 block uppercase">Quiz Kanji</span>
                    <strong className="text-base font-black text-emerald-800">{item.totalQuizQuestions} Câu</strong>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-3 border-t border-[#EADECF]/60">
                <Link
                  href={`/admin/kanji/${item.lessonId}`}
                  className="w-full py-3 px-4 bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 text-white font-black text-xs rounded-2xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer hover:scale-[1.02]"
                >
                  <span>Biên Tập Kanji Bài #{item.lessonId}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  onClick={() => handleAutoGenerateKanji(item.lessonId)}
                  className="w-full py-2.5 px-4 bg-[#FAF5F0] hover:bg-[#FAF3EB] border border-[#EADECF] text-[#76685F] hover:text-amber-700 font-extrabold text-xs rounded-2xl transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  <span>⚡ Tự Động Sinh 20 Kanji & Quiz</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
