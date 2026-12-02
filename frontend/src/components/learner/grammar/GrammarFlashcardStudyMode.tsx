"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { apiClient } from "@/lib/api/client";
import GrammarFlashcard3D, { GrammarFlashcardDto } from "./GrammarFlashcard3D";
import {
  ArrowLeft,
  RotateCcw,
  Sparkles,
  Trophy,
  CheckCircle2,
  BookOpen,
  Volume2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Zap,
} from "lucide-react";

interface GrammarFlashcardStudyModeProps {
  cards: GrammarFlashcardDto[];
  levelCode?: string;
  sessionTitle?: string;
  onBack?: () => void;
  favoriteIds?: Set<number | string>;
  onToggleFavorite?: (id: number | string) => void;
}

export default function GrammarFlashcardStudyMode({
  cards,
  levelCode = "N5",
  sessionTitle = "Ôn tập Thẻ Ghi Nhớ Ngữ Pháp",
  onBack,
  favoriteIds = new Set(),
  onToggleFavorite,
}: GrammarFlashcardStudyModeProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [sessionCompleted, setSessionCompleted] = useState<boolean>(false);

  // Ratings history tracking for session stats
  const [stats, setStats] = useState({
    again: 0,
    good: 0,
    easy: 0,
  });

  const totalCards = cards.length;
  const currentCard = cards[currentIndex];

  const handleNextCard = useCallback(() => {
    setIsFlipped(false);
    if (currentIndex < totalCards - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setSessionCompleted(true);
    }
  }, [currentIndex, totalCards]);

  const handlePrevCard = useCallback(() => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const handleRating = useCallback(
    async (rating: "AGAIN" | "GOOD" | "EASY") => {
      if (!currentCard) return;

      setStats((prev) => ({
        ...prev,
        again: rating === "AGAIN" ? prev.again + 1 : prev.again,
        good: rating === "GOOD" ? prev.good + 1 : prev.good,
        easy: rating === "EASY" ? prev.easy + 1 : prev.easy,
      }));

      // Sync review with Backend API
      try {
        await apiClient("/learner/flashcards/review", {
          method: "POST",
          body: JSON.stringify({
            contentType: "GRAMMAR",
            contentId: Number(currentCard.grammarId) || 0,
            rating: rating,
            durationSeconds: 8,
          }),
        });
      } catch (err) {
        console.error("Lỗi khi đồng bộ flashcard ngữ pháp:", err);
      }

      handleNextCard();
    },
    [currentCard, handleNextCard]
  );

  // Keyboard Navigation Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (sessionCompleted) return;

      if (e.code === "Space") {
        e.preventDefault();
        setIsFlipped((prev) => !prev);
      } else if (e.code === "ArrowRight") {
        e.preventDefault();
        handleNextCard();
      } else if (e.code === "ArrowLeft") {
        e.preventDefault();
        handlePrevCard();
      } else if (isFlipped) {
        if (e.key === "1") {
          handleRating("AGAIN");
        } else if (e.key === "2") {
          handleRating("GOOD");
        } else if (e.key === "3") {
          handleRating("EASY");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFlipped, sessionCompleted, handleNextCard, handlePrevCard, handleRating]);

  const handleRestartSession = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setSessionCompleted(false);
    setStats({ again: 0, good: 0, easy: 0 });
  };

  if (!cards || cards.length === 0) {
    return (
      <div className="w-full bg-[#FFFDF9] border-2 border-[#E8DCCF] rounded-3xl p-8 text-center space-y-4">
        <BookOpen className="w-12 h-12 text-[#C65D4B] mx-auto opacity-40" />
        <h3 className="text-base font-extrabold text-[#231917]">Không tìm thấy thẻ ngữ pháp</h3>
        <p className="text-xs text-[#76685F]">Vui lòng chọn bài học khác để tiếp tục ôn tập!</p>
        {onBack && (
          <button
            onClick={onBack}
            className="px-5 py-2.5 rounded-xl bg-[#C65D4B] text-white font-bold text-xs shadow-xs"
          >
            Quay lại
          </button>
        )}
      </div>
    );
  }

  const progressPercent = Math.round(((currentIndex + 1) / totalCards) * 100);

  return (
    <div className="w-full space-y-6">
      {/* Top Session Progress Bar */}
      <div className="bg-[#FFFDF9] border-2 border-[#E8DCCF] rounded-3xl p-4 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                onClick={onBack}
                className="p-2 rounded-xl bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#231917] transition-all font-bold text-xs flex items-center gap-1.5 border border-[#E5D7C7] cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Thoát
              </button>
            )}
            <div>
              <h2 className="text-xs sm:text-sm font-extrabold text-[#231917] font-serif">
                {sessionTitle}
              </h2>
              <span className="text-[11px] font-bold text-[#C65D4B]">
                Thẻ {currentIndex + 1} / {totalCards} ({progressPercent}%)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsFlipped((p) => !p)}
              className="px-3.5 py-1.5 rounded-xl bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#56423E] text-xs font-extrabold transition-all border border-[#E5D7C7] cursor-pointer"
            >
              Lật Thẻ (Space)
            </button>
          </div>
        </div>

        {/* Progress Bar Track */}
        <div className="w-full h-2.5 bg-[#F5EFE6] rounded-full overflow-hidden border border-[#E5D7C7]">
          <motion.div
            className="h-full bg-gradient-to-r from-[#C65D4B] via-[#E56B6F] to-[#FF8C66] rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Main Flashcard Workspace */}
      {!sessionCompleted ? (
        <div className="space-y-4">
          <GrammarFlashcard3D
            card={currentCard}
            isFlipped={isFlipped}
            onFlip={() => setIsFlipped((p) => !p)}
            onRate={handleRating}
            isFavorite={favoriteIds.has(currentCard.grammarId)}
            onToggleFavorite={onToggleFavorite}
            cardIndex={currentIndex + 1}
            totalCards={totalCards}
          />

          {/* Controls Bar: Prev / Next buttons */}
          <div className="flex items-center justify-between max-w-2xl mx-auto px-2">
            <button
              type="button"
              onClick={handlePrevCard}
              disabled={currentIndex === 0}
              className="px-4 py-2.5 rounded-2xl bg-[#FFFDF9] border-2 border-[#E8DCCF] hover:border-[#C65D4B] disabled:opacity-40 text-[#231917] font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <ChevronLeft className="w-4 h-4" /> Thẻ trước
            </button>

            <span className="text-[11px] text-[#8B6F5A] font-semibold hidden sm:inline">
              Mẹo: Phím 1 (Chưa thuộc), Phím 2 (Tạm nhớ), Phím 3 (Đã thuộc)
            </span>

            <button
              type="button"
              onClick={handleNextCard}
              className="px-4 py-2.5 rounded-2xl bg-[#C65D4B] hover:bg-[#B04F3F] text-white font-bold text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              Thẻ kế tiếp <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Celebration Completed View */
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF4EB] to-[#FFF8F6] border-2 border-[#E8DCCF] rounded-[32px] p-8 text-center space-y-6 max-w-xl mx-auto shadow-lg"
        >
          <div className="w-20 h-20 rounded-full bg-[#FFF0ED] border-2 border-[#F9CDC5] flex items-center justify-center mx-auto text-[#C65D4B] shadow-sm">
            <Trophy className="w-10 h-10 animate-bounce" />
          </div>

          <div className="space-y-2">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#231917] font-serif">
              Tuyệt Vời! Đã Hoàn Thành Phiên Ôn Tập 🎉
            </h3>
            <p className="text-xs sm:text-sm text-[#76685F] font-medium">
              Bạn đã hoàn thành ôn tập tất cả <strong className="text-[#C65D4B]">{totalCards}</strong> mẫu ngữ pháp!
            </p>
          </div>

          {/* Stats Summary Grid */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-center">
              <span className="text-lg font-extrabold text-rose-600 block">{stats.again}</span>
              <span className="text-[11px] font-bold text-rose-700">Chưa thuộc</span>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-center">
              <span className="text-lg font-extrabold text-amber-600 block">{stats.good}</span>
              <span className="text-[11px] font-bold text-amber-700">Tạm nhớ</span>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-center">
              <span className="text-lg font-extrabold text-emerald-600 block">{stats.easy}</span>
              <span className="text-[11px] font-bold text-emerald-700">Đã thuộc</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-4 border-t border-[#E8DFD1]">
            <button
              onClick={handleRestartSession}
              className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#231917] font-bold text-xs transition-all flex items-center justify-center gap-2 border border-[#E5D7C7] cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Ôn lại từ đầu
            </button>

            {onBack && (
              <button
                onClick={onBack}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-[#C65D4B] hover:bg-[#B04F3F] text-white font-bold text-xs transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Quay lại kho bài học</span>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
