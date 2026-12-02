"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { apiClient } from "@/lib/api/client";
import LearnerHeader from "@/components/learner/LearnerHeader";
import LearnerFooter from "@/components/learner/LearnerFooter";
import GrammarFlashcard3D, { GrammarFlashcardDto } from "@/components/learner/grammar/GrammarFlashcard3D";
import GrammarFlashcardStudyMode from "@/components/learner/grammar/GrammarFlashcardStudyMode";

import {
  ArrowLeft,
  Check,
  Search,
  RotateCcw,
  BookOpen,
  ChevronRight,
  Sparkles,
  Heart,
  Volume2,
  Lightbulb,
  CheckCheck,
} from "lucide-react";

interface LessonOption {
  lessonId: number;
  title: string;
  kanjiTitle: string;
  sortOrder: number;
  levelCode: string;
}

const toKanjiNumber = (num: number): string => {
  const kanjiNums = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九", "十"];
  if (num <= 10) return kanjiNums[num] || `${num}`;
  if (num < 20) return `十${kanjiNums[num % 10] || ""}`;
  const tens = Math.floor(num / 10);
  const units = num % 10;
  return `${kanjiNums[tens]}十${units > 0 ? kanjiNums[units] : ""}`;
};

const DEFAULT_N5_LESSONS: LessonOption[] = Array.from({ length: 25 }, (_, i) => ({
  lessonId: i + 1,
  title: `Bài ${i + 1}`,
  kanjiTitle: `第${toKanjiNumber(i + 1)}課`,
  sortOrder: i + 1,
  levelCode: "N5",
}));

const DEFAULT_N4_LESSONS: LessonOption[] = Array.from({ length: 25 }, (_, i) => ({
  lessonId: i + 26,
  title: `Bài ${i + 26}`,
  kanjiTitle: `第${toKanjiNumber(i + 26)}課`,
  sortOrder: i + 26,
  levelCode: "N4",
}));

const DEFAULT_N3_LESSONS: LessonOption[] = Array.from({ length: 15 }, (_, i) => ({
  lessonId: i + 51,
  title: `Bài ${i + 51}`,
  kanjiTitle: `第${toKanjiNumber(i + 51)}課`,
  sortOrder: i + 51,
  levelCode: "N3",
}));

// Fallback seed grammar points generator for offline/guest users
const getFallbackGrammarForLesson = (lessonId: number, levelCode: string): GrammarFlashcardDto[] => {
  if (lessonId === 1) {
    return [
      {
        grammarId: 101,
        pattern: "N1 は N2 です",
        meaning: "N1 là N2",
        explanation: "Dùng để giới thiệu tên, quốc tịch, nghề nghiệp. Trợ từ は (đọc là WA) đánh dấu chủ đề.",
        structure: "N1 + は + N2 + です",
        levelCode: levelCode,
        lessonNumber: 1,
        examples: [
          { japaneseText: "私（わたし）は 学生（がくせい）です。", furiganaText: "私（わたし）は 学生（がくせい）です。", meaningVi: "Tôi là sinh viên." },
          { japaneseText: "田中さんは 先生です。", furiganaText: "田中（たなか）さんは 先生（せんせい）です。", meaningVi: "Anh Tanaka là giáo viên." },
        ],
      },
      {
        grammarId: 102,
        pattern: "N1 は N2 ではありません",
        meaning: "N1 không phải là N2",
        explanation: "Dùng để phủ định câu danh từ. Trong văn nói có thể dùng じゃありません.",
        structure: "N1 + は + N2 + ではありません / じゃありません",
        levelCode: levelCode,
        lessonNumber: 1,
        examples: [
          { japaneseText: "山田さんは 医者ではありません。", furiganaText: "山田（やまだ）さんは 医者（いしゃ）ではありません。", meaningVi: "Anh Yamada không phải là bác sĩ." },
        ],
      },
      {
        grammarId: 103,
        pattern: "N1 は N2 ですか",
        meaning: "N1 có phải là N2 không?",
        explanation: "Câu hỏi nghi vấn danh từ. Trợ từ か ở cuối câu thể hiện nghi vấn.",
        structure: "N1 + は + N2 + ですか",
        levelCode: levelCode,
        lessonNumber: 1,
        examples: [
          { japaneseText: "あの方は どなたですか。", furiganaText: "あの方は どなたですか。", meaningVi: "Vị kia là ai vậy?" },
        ],
      },
    ];
  }
  if (lessonId === 2) {
    return [
      {
        grammarId: 104,
        pattern: "これ / それ / あれ",
        meaning: "Cái này / Cái đó / Cái kia",
        explanation: "Chỉ định từ làm chủ ngữ trong câu chỉ vật.",
        structure: "これ / それ / あれ + は + N + です",
        levelCode: levelCode,
        lessonNumber: 2,
        examples: [
          { japaneseText: "これは 本です。", furiganaText: "これは 本（ほん）です。", meaningVi: "Cái này là sách." },
        ],
      },
    ];
  }
  return [
    {
      grammarId: lessonId * 10 + 1,
      pattern: `Mẫu ngữ pháp bài ${lessonId}`,
      meaning: `Ý nghĩa ngữ pháp trọng tâm bài ${lessonId}`,
      explanation: `Giải thích chi tiết cấu trúc và cách sử dụng bài học số ${lessonId}.`,
      structure: `Cấu trúc chính + Bài ${lessonId}`,
      levelCode: levelCode,
      lessonNumber: lessonId,
      examples: [
        { japaneseText: "これは 例文です。", furiganaText: "これは 例文（れいぶん）です。", meaningVi: "Đây là câu ví dụ mẫu." },
      ],
    },
  ];
};

export default function GrammarFlashcardsPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedLevel, setSelectedLevel] = useState<"N5" | "N4" | "N3">("N5");
  const [selectedLessonIds, setSelectedLessonIds] = useState<number[]>([1, 2, 3]);

  // Mode: "flashcard" | "list"
  const [studyMode, setStudyMode] = useState<"flashcard" | "list">("flashcard");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [aggregatedGrammars, setAggregatedGrammars] = useState<GrammarFlashcardDto[]>([]);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState("");
  const [favoriteIds, setFavoriteIds] = useState<Set<number | string>>(new Set());
  const [reviewScopeFilter, setReviewScopeFilter] = useState<"ALL" | "FAVORITES">("ALL");

  const activeLessonOptions =
    selectedLevel === "N5"
      ? DEFAULT_N5_LESSONS
      : selectedLevel === "N4"
      ? DEFAULT_N4_LESSONS
      : DEFAULT_N3_LESSONS;

  const handleToggleLesson = (id: number) => {
    setSelectedLessonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedLessonIds(activeLessonOptions.map((l) => l.lessonId));
  };

  const handleDeselectAll = () => {
    setSelectedLessonIds([]);
  };

  const handleSelectRange = (count: number) => {
    setSelectedLessonIds(activeLessonOptions.slice(0, count).map((l) => l.lessonId));
  };

  const handleToggleFavorite = (id: number | string) => {
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleStartReview = async () => {
    if (selectedLessonIds.length === 0) return;
    setIsLoading(true);

    try {
      let combined: GrammarFlashcardDto[] = [];
      const requests = selectedLessonIds.map(async (id) => {
        try {
          const res = await apiClient<any[]>(`/curriculum/lessons/${id}/grammar`);
          if (res && res.data && Array.isArray(res.data) && res.data.length > 0) {
            return res.data.map((g: any) => ({
              grammarId: g.grammarId || g.id,
              pattern: g.pattern || g.title,
              meaning: g.meaning,
              explanation: g.explanation,
              structure: g.structure,
              usageNotes: g.usageNotes,
              levelCode: selectedLevel,
              lessonNumber: id,
              examples: g.examples || [],
            }));
          }
        } catch (e) {}
        return getFallbackGrammarForLesson(id, selectedLevel);
      });

      const results = await Promise.all(requests);
      results.forEach((arr) => {
        if (arr && arr.length > 0) combined = combined.concat(arr);
      });

      if (combined.length === 0) {
        alert("Chưa có dữ liệu ngữ pháp cho bài đã chọn. Vui lòng chọn bài khác!");
        setIsLoading(false);
        return;
      }

      // Shuffle list for fast memory recall
      const shuffled = combined.sort(() => 0.5 - Math.random());
      setAggregatedGrammars(shuffled);
      setIsPlaying(true);
    } catch (err) {
      console.error("Lỗi khi tải ngữ pháp ôn tập:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const activeGrammars = useMemo(() => {
    if (reviewScopeFilter === "FAVORITES") {
      return aggregatedGrammars.filter((g) => favoriteIds.has(g.grammarId));
    }
    return aggregatedGrammars;
  }, [aggregatedGrammars, reviewScopeFilter, favoriteIds]);

  const filteredGrammars = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return activeGrammars;
    return activeGrammars.filter(
      (g) =>
        g.pattern.toLowerCase().includes(q) ||
        g.meaning.toLowerCase().includes(q) ||
        g.structure.toLowerCase().includes(q)
    );
  }, [activeGrammars, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B211D] font-sans antialiased flex flex-col justify-between">
      <div>
        <LearnerHeader />

        <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-20 space-y-8">
          {/* Breadcrumb Bar */}
          <div className="flex items-center justify-between border-b border-[#E8DFD1] pb-4">
            <Link
              href="/grammar"
              className="inline-flex items-center gap-2 text-xs font-bold text-[#8B6F5A] hover:text-[#C65D4B] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Trung Tâm Ngữ Pháp
            </Link>
            <div className="flex items-center gap-3">
              <span className="text-xs font-serif tracking-[0.25em] text-[#C65D4B] font-bold">
                文法・暗記
              </span>
              <span className="text-xs font-mono tracking-widest text-[#DED3C8]">|</span>
              <span className="font-jp text-xs font-bold text-[#8B6F5A]">
                Ôn Tập Flashcards Ngữ Pháp 3D
              </span>
            </div>
          </div>

          {!isPlaying ? (
            /* STEP 1: LESSON SELECTOR FOR GRAMMAR FLASHCARDS */
            <div className="space-y-8">
              {/* Hero Banner */}
              <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#FFFDF9] via-[#FAF4EB] to-[#FFF8F6] border-2 border-[#E8DCCF] p-6 sm:p-10 shadow-sm">
                <div className="relative z-10 space-y-4 max-w-2xl">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C65D4B]/10 border border-[#C65D4B]/20 text-[#C65D4B] text-xs font-extrabold tracking-wide">
                    <Sparkles className="w-3.5 h-3.5 text-[#C65D4B]" />
                    <span>Luyện Tập Phản Xạ • Lật Thẻ Ghi Nhớ Mẫu Ngữ Pháp</span>
                  </div>

                  <h1 className="text-3xl sm:text-4xl font-extrabold text-[#231917] tracking-tight font-serif leading-tight">
                    Ôn Tập <span className="text-[#C65D4B]">Flashcard Ngữ Pháp</span>
                  </h1>

                  <p className="text-xs sm:text-sm text-[#76685F] leading-relaxed font-medium">
                    Tích chọn các bài ngữ pháp bạn muốn củng cố. Hệ thống sẽ xáo trộn mẫu câu, ví dụ minh họa và hỗ trợ lật thẻ 3D ghi nhớ cực nhanh!
                  </p>
                </div>
              </div>

              {/* Main Selection Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column: Lesson Selection */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#E8DCCF] p-6 shadow-xs space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E8DFD1] pb-4">
                      <div>
                        <span className="text-xs font-serif text-[#C65D4B] uppercase tracking-widest block font-extrabold">
                          1. Chọn Trình Độ JLPT
                        </span>
                        <span className="text-xs text-[#8B6F5A] font-medium">
                          Click vào cấp độ để hiển thị danh sách bài học
                        </span>
                      </div>

                      <div className="flex gap-1.5 bg-[#F5EFE6] p-1.5 rounded-2xl border border-[#E5D7C7]">
                        {(["N5", "N4", "N3"] as const).map((lvl) => {
                          const isActive = selectedLevel === lvl;
                          return (
                            <button
                              key={lvl}
                              onClick={() => {
                                setSelectedLevel(lvl);
                                setSelectedLessonIds(
                                  lvl === "N5" ? [1, 2, 3] : lvl === "N4" ? [26, 27] : [51, 52]
                                );
                              }}
                              className={`px-5 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                                isActive
                                  ? "bg-[#C65D4B] text-white shadow-md font-serif"
                                  : "text-[#76685F] hover:text-[#231917]"
                              }`}
                            >
                              JLPT {lvl}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Toolbar Quick Select */}
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="text-[#8B6F5A] font-semibold">Đã tích chọn:</span>
                        <span className="font-extrabold text-[#C65D4B] bg-[#C65D4B]/10 border border-[#C65D4B]/20 px-3 py-0.5 rounded-full">
                          {selectedLessonIds.length} / {activeLessonOptions.length} bài
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => handleSelectRange(5)}
                          className="px-3 py-1 rounded-xl bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#56423E] text-[11px] font-bold transition-all border border-[#E5D7C7] cursor-pointer"
                        >
                          5 Bài đầu
                        </button>
                        <button
                          onClick={() => handleSelectRange(10)}
                          className="px-3 py-1 rounded-xl bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#56423E] text-[11px] font-bold transition-all border border-[#E5D7C7] cursor-pointer"
                        >
                          10 Bài đầu
                        </button>
                        <button
                          onClick={handleSelectAll}
                          className="px-3 py-1 rounded-xl bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#56423E] text-[11px] font-bold transition-all border border-[#E5D7C7] cursor-pointer"
                        >
                          Chọn tất cả
                        </button>
                        <button
                          onClick={handleDeselectAll}
                          className="px-3 py-1 rounded-xl bg-[#F5EFE6] hover:bg-[#FDF0EE] text-rose-600 text-[11px] font-bold transition-all border border-[#E5D7C7] cursor-pointer"
                        >
                          Bỏ chọn
                        </button>
                      </div>
                    </div>

                    {/* Lesson Grid Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-1">
                      {activeLessonOptions.map((item) => {
                        const isChecked = selectedLessonIds.includes(item.lessonId);
                        return (
                          <motion.button
                            key={item.lessonId}
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            type="button"
                            onClick={() => handleToggleLesson(item.lessonId)}
                            className={`p-3.5 rounded-2xl border-2 transition-all flex flex-col justify-between text-left cursor-pointer relative overflow-hidden group ${
                              isChecked
                                ? "border-[#C65D4B] bg-[#FFF5F2] text-[#C65D4B] shadow-xs font-bold"
                                : "border-[#E8DCCF] bg-white hover:border-[#C65D4B]/40 text-[#231917]"
                            }`}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className="text-[10px] font-serif text-[#8B6F5A]">
                                {item.kanjiTitle}
                              </span>
                              {isChecked ? (
                                <div className="w-4 h-4 rounded-full bg-[#C65D4B] flex items-center justify-center shadow-xs">
                                  <Check className="w-3 h-3 text-white stroke-[3]" />
                                </div>
                              ) : (
                                <div className="w-3.5 h-3.5 rounded-md border-2 border-[#DED3C8] group-hover:border-[#C65D4B]" />
                              )}
                            </div>
                            <span className="text-xs font-extrabold pt-2 block font-sans">
                              {item.title}
                            </span>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Right Column: Mode & Action */}
                <div className="lg:col-span-4 space-y-6">
                  <div className="bg-[#FFFDF9] rounded-3xl border-2 border-[#E8DCCF] p-6 shadow-xs space-y-6 sticky top-20">
                    <div>
                      <span className="text-xs font-serif text-[#C65D4B] uppercase tracking-widest block font-extrabold">
                        2. Bắt Đầu Phiên Học
                      </span>
                      <span className="text-xs text-[#8B6F5A] font-medium">
                        Tổng hợp mẫu ngữ pháp và đưa vào Flashcards
                      </span>
                    </div>

                    <button
                      onClick={handleStartReview}
                      disabled={selectedLessonIds.length === 0 || isLoading}
                      className="w-full py-4 px-6 rounded-2xl bg-[#C65D4B] hover:bg-[#B04F3F] disabled:opacity-40 text-white font-serif font-bold text-xs tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer hover:scale-102 active:scale-98"
                    >
                      {isLoading ? (
                        <span>Đang Tổng Hợp Ngữ Pháp...</span>
                      ) : (
                        <>
                          <span>Bắt Đầu Ôn Flashcard ({selectedLessonIds.length} Bài)</span>
                          <ChevronRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* STEP 2: ACTIVE FLASHCARD STUDY MODE */
            <div className="space-y-6">
              {/* Action Switcher Bar */}
              <div className="bg-[#FFFDF9] border-2 border-[#E8DCCF] rounded-3xl p-4 shadow-sm flex items-center justify-between gap-4">
                <button
                  onClick={() => setIsPlaying(false)}
                  className="px-4 py-2 rounded-xl bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#231917] transition-all font-bold text-xs flex items-center gap-2 border border-[#E5D7C7] cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Chọn Lại Bài Học
                </button>

                {/* Mode Tabs */}
                <div className="flex items-center gap-1.5 bg-[#F5EFE6] p-1 rounded-2xl border border-[#E5D7C7]">
                  <button
                    onClick={() => setStudyMode("flashcard")}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      studyMode === "flashcard"
                        ? "bg-[#C65D4B] text-white shadow-2xs"
                        : "text-[#76685F] hover:text-[#231917]"
                    }`}
                  >
                    🎴 Thẻ Ghi Nhớ 3D
                  </button>
                  <button
                    onClick={() => setStudyMode("list")}
                    className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      studyMode === "list"
                        ? "bg-[#C65D4B] text-white shadow-2xs"
                        : "text-[#76685F] hover:text-[#231917]"
                    }`}
                  >
                    📖 Danh Sách Ngữ Pháp
                  </button>
                </div>
              </div>

              {/* RENDER ACTIVE MODE */}
              {studyMode === "flashcard" ? (
                <GrammarFlashcardStudyMode
                  cards={activeGrammars}
                  levelCode={selectedLevel}
                  sessionTitle={`Ôn tập ${selectedLessonIds.length} bài (${activeGrammars.length} mẫu ngữ pháp)`}
                  onBack={() => setIsPlaying(false)}
                  favoriteIds={favoriteIds}
                  onToggleFavorite={handleToggleFavorite}
                />
              ) : (
                /* SEARCHABLE GRAMMAR LIST MODE */
                <div className="space-y-4">
                  {/* Search Bar */}
                  <div className="relative w-full max-w-md mx-auto">
                    <Search className="w-4 h-4 text-[#8B6F5A] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Tìm kiếm theo mẫu ngữ pháp, cấu trúc, ý nghĩa..."
                      className="w-full text-xs font-medium pl-10 pr-4 py-2.5 rounded-2xl bg-[#FFFDF9] border-2 border-[#E8DCCF] text-[#231917] placeholder-[#8B6F5A]/60 focus:border-[#C65D4B] outline-none"
                    />
                  </div>

                  {/* Cards List */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredGrammars.map((item) => (
                      <div
                        key={item.grammarId}
                        className="bg-[#FFFDF9] border-2 border-[#E8DCCF] rounded-2xl p-5 space-y-3 hover:border-[#C65D4B]/40 transition-colors shadow-xs"
                      >
                        <div className="flex items-center justify-between border-b border-[#E8DFD1] pb-2">
                          <span className="text-xs font-serif font-extrabold text-[#C65D4B]">
                            JLPT {item.levelCode || "N5"} • Bài {item.lessonNumber || 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleFavorite(item.grammarId)}
                            className="text-[#76685F] hover:text-rose-500"
                          >
                            <Heart
                              className={`w-4 h-4 ${
                                favoriteIds.has(item.grammarId) ? "fill-rose-500 text-rose-500" : ""
                              }`}
                            />
                          </button>
                        </div>

                        <div className="space-y-1">
                          <h3 className="text-lg font-extrabold text-[#231917] font-jp">{item.pattern}</h3>
                          <p className="text-xs font-bold text-[#C65D4B]">{item.meaning}</p>
                        </div>

                        <div className="bg-[#FAF6EE] p-2.5 rounded-xl text-xs font-mono border border-[#E5D7C7]">
                          {item.structure}
                        </div>

                        {item.explanation && (
                          <p className="text-xs text-[#76685F] leading-relaxed">{item.explanation}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      <LearnerFooter />
    </div>
  );
}
