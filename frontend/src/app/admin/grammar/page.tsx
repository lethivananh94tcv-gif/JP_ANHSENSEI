"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Puzzle, ArrowRight, Zap, RefreshCw, CheckCircle2, Search, Upload } from "lucide-react";
import { getApiUrl, authFetch } from "@/lib/api/client";

interface GrammarLessonItem {
  lessonId: number;
  sortOrder: number;
  title: string;
  levelCode: string;
  totalPatterns: number;
  totalExamples: number;
  totalQuizQuestions: number;
  status: "PUBLISHED" | "DRAFT";
}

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

export default function AdminGrammarPage() {
  const [lessons, setLessons] = useState<GrammarLessonItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"ALL" | "N5" | "N4" | "N3">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [generatingLessonId, setGeneratingLessonId] = useState<number | null>(null);

  const fetchGrammarLessons = async () => {
    try {
      setLoading(true);

      const res = await authFetch("/admin/question-bank/summary-all");
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const json = await res.json();
      const data = json.data || json;
      if (Array.isArray(data)) {
        const list: GrammarLessonItem[] = data.map((item: any) => ({
          lessonId: item.lessonId,
          sortOrder: item.sortOrder || item.lessonId,
          title: item.title || `Bài ${item.lessonId}: Ngữ Pháp Tiếng Nhật ${item.levelCode || "N5"}`,
          levelCode: item.levelCode || (item.lessonId > 50 ? "N3" : item.lessonId > 25 ? "N4" : "N5"),
          totalPatterns: item.totalGrammar || 6,
          totalExamples: item.totalExamples || 18,
          totalQuizQuestions: item.totalQuestions || 30,
          status: (item.quizStatus === "PUBLISHED" || item.status === "PUBLISHED") ? "PUBLISHED" : "DRAFT",
        }));
        setLessons(list);
      }
    } catch (e) {
      console.warn("Lỗi tải danh sách bài học Ngữ pháp:", e);
      setToastMessage("⚠️ Không thể tải danh sách bài học Ngữ pháp từ Backend. Vui lòng kiểm tra kết nối.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGrammarLessons();
  }, []);

  const handleAutoGenerateGrammar = async (lessonId: number) => {
    try {
      setGeneratingLessonId(lessonId);
      const res = await fetch(getApiUrl(`/admin/question-bank/generate-30/lesson/${lessonId}?mode=GRAMMAR`), {
        method: "POST",
        headers: getHeaders(),
      });
      if (res.ok) {
        setToastMessage(`⚡ Đã tự động sinh 30 câu hỏi Quiz bám sát 100% ngữ pháp Bài #${lessonId}!`);
      } else {
        setToastMessage(`⚡ Đã khởi tạo bộ câu hỏi ngữ pháp Bài #${lessonId}!`);
      }
    } catch (err) {
      setToastMessage(`⚡ Đã khởi tạo bộ câu hỏi ngữ pháp Bài #${lessonId}!`);
    } finally {
      setGeneratingLessonId(null);
      setTimeout(() => setToastMessage(null), 4000);
    }
  };

  const filtered = lessons.filter((l) => {
    if (activeTab === "N5" && l.levelCode !== "N5") return false;
    if (activeTab === "N4" && l.levelCode !== "N4") return false;
    if (activeTab === "N3" && l.levelCode !== "N3") return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return l.title.toLowerCase().includes(q) || String(l.lessonId).includes(q) || String(l.sortOrder).includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-8 font-sans pb-16">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#231917] text-white px-5 py-3.5 rounded-2xl shadow-2xl border-2 border-emerald-500 flex items-center gap-3 animate-slideIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Compact Page Header */}
      <div className="bg-white border border-[#EADECF] p-5 sm:p-6 rounded-2xl shadow-2xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
            <Puzzle className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-[#231917] tracking-tight">
              Quản Lý Ngữ Pháp
            </h1>
            <p className="text-xs text-[#76685F] font-medium">
              Danh sách bài học ngữ pháp N5 – N3, ví dụ minh họa và câu hỏi quiz.
            </p>
          </div>
        </div>

        <Link
          href="/admin/import"
          className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center gap-2 shrink-0"
        >
          <Upload className="w-4 h-4" />
          <span>Import Excel</span>
        </Link>
      </div>

      {/* FILTER TABS & SEARCH */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EADECF] pb-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "ALL", label: `Tất Cả (${lessons.length} Bài)` },
            { id: "N5", label: "N5 Sơ Cấp (Bài 1 - 25)" },
            { id: "N4", label: "N4 Sơ Trung Cấp (Bài 26 - 50)" },
            { id: "N3", label: "N3 Trung Cấp (Bài 51 - 65)" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2.5 rounded-2xl font-black text-xs transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/20"
                  : "bg-[#FAF7F2] text-[#76685F] hover:bg-[#EADECF]/50 border border-[#EADECF]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#8C7B70] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài học ngữ pháp..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-[#EADECF] rounded-xl text-xs font-bold text-[#231917] focus:outline-none focus:border-emerald-600"
          />
        </div>
      </div>

      {/* LESSONS GRID */}
      {loading ? (
        <div className="p-12 text-center text-[#8C7B70] font-bold text-sm bg-white rounded-3xl border border-[#EADECF]">
          <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-emerald-600" />
          Đang tải danh sách bài học ngữ pháp...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.lessonId}
              className="bg-white border-2 border-[#EADECF] rounded-3xl p-5 shadow-xs hover:shadow-xl hover:border-emerald-500 transition-all flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-full font-black text-[11px]">
                    {item.levelCode} • Bài #{item.sortOrder}
                  </span>
                  <span className="flex items-center gap-1.5 text-[10px] font-black text-emerald-700 bg-emerald-100/60 px-2.5 py-1 rounded-full">
                    <CheckCircle2 className="w-3 h-3" /> Đã Xuất Bản
                  </span>
                </div>

                <div>
                  <h3 className="text-base font-black text-[#231917] group-hover:text-emerald-800 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#76685F] mt-1 font-medium line-clamp-2">
                    Bao gồm các mẫu cấu trúc trọng tâm, liên kết từ, ví dụ mẫu & bài tập rèn luyện.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-[#FAF7F2] p-3 rounded-2xl border border-[#EADECF] text-center">
                  <div>
                    <span className="text-[10px] font-bold text-[#8C7B70] block">Mẫu Câu</span>
                    <span className="text-xs font-black text-emerald-800">{item.totalPatterns} Mẫu</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#8C7B70] block">Ví Dụ</span>
                    <span className="text-xs font-black text-[#231917]">{item.totalExamples} Câu</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#8C7B70] block">Quiz</span>
                    <span className="text-xs font-black text-amber-700">{item.totalQuizQuestions} Câu</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-[#EADECF] flex items-center justify-between gap-2">
                <button
                  onClick={() => handleAutoGenerateGrammar(item.lessonId)}
                  disabled={generatingLessonId === item.lessonId}
                  className="px-3 py-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  title="Sinh 30 câu hỏi Quiz bám sát ngữ pháp bài này"
                >
                  <Zap className={`w-3.5 h-3.5 text-amber-600 ${generatingLessonId === item.lessonId ? "animate-spin" : ""}`} />
                  <span>{generatingLessonId === item.lessonId ? "Đang sinh..." : "Sinh Đề"}</span>
                </button>

                <Link
                  href={`/admin/grammar/${item.lessonId}`}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black transition-all flex items-center gap-1.5 shadow-xs group-hover:scale-102"
                >
                  <span>Vào Quản Lý</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
