"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Volume2,
  Heart,
  RotateCcw,
  Sparkles,
  BookOpen,
  ChevronRight,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  AlertCircle,
  Flame,
} from "lucide-react";

export interface GrammarExampleItem {
  japaneseText: string;
  furiganaText?: string;
  meaningVi: string;
  audioUrl?: string;
}

export interface GrammarFlashcardDto {
  grammarId: number | string;
  pattern: string;
  meaning: string;
  explanation: string;
  structure: string;
  usageNotes?: string;
  levelCode?: string;
  lessonNumber?: number;
  examples?: GrammarExampleItem[];
}

interface GrammarFlashcard3DProps {
  card: GrammarFlashcardDto;
  isFlipped: boolean;
  onFlip: () => void;
  onRate?: (rating: "AGAIN" | "GOOD" | "EASY") => void;
  isFavorite?: boolean;
  onToggleFavorite?: (id: number | string) => void;
  cardIndex?: number;
  totalCards?: number;
}

export default function GrammarFlashcard3D({
  card,
  isFlipped,
  onFlip,
  onRate,
  isFavorite = false,
  onToggleFavorite,
  cardIndex = 1,
  totalCards = 1,
}: GrammarFlashcard3DProps) {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Play Japanese audio or fallback to Web Speech Synthesis
  const handlePlayAudio = (e?: React.MouseEvent, textToSpeak?: string, audioUrl?: string) => {
    if (e) e.stopPropagation();

    if (audioUrl) {
      try {
        const audio = new Audio(audioUrl);
        setIsPlayingAudio(true);
        audio.play().catch(() => playSpeech(textToSpeak || card.pattern));
        audio.onended = () => setIsPlayingAudio(false);
        return;
      } catch (err) {}
    }

    playSpeech(textToSpeak || card.pattern);
  };

  const playSpeech = (text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const cleanText = text.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "");
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "ja-JP";
      utterance.rate = 0.85;

      setIsPlayingAudio(true);
      utterance.onend = () => setIsPlayingAudio(false);
      utterance.onerror = () => setIsPlayingAudio(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto perspective-1000 my-4 select-none">
      {/* 3D Rotating Container */}
      <motion.div
        className="w-full min-h-[420px] sm:min-h-[460px] relative cursor-pointer group"
        onClick={onFlip}
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* ==================== FRONT OF FLASHCARD ==================== */}
        <div
          className={`absolute inset-0 w-full h-full rounded-[32px] border-2 bg-gradient-to-br from-[#FFFDF9] via-[#FAF5EE] to-[#FFF8F6] p-6 sm:p-8 flex flex-col justify-between shadow-lg hover:shadow-xl transition-shadow backface-hidden ${
            isFlipped ? "pointer-events-none" : "border-[#E8DCCF]"
          }`}
        >
          {/* Subtle Japanese Watermark */}
          <div className="absolute right-6 bottom-4 pointer-events-none select-none text-[110px] font-serif font-black text-[#C65D4B]/5 leading-none">
            文法
          </div>

          {/* Top Header Bar */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#C65D4B] text-white text-[11px] font-extrabold tracking-wider font-serif shadow-xs">
                JLPT {card.levelCode || "N5"}
              </span>
              {card.lessonNumber && (
                <span className="px-2.5 py-1 rounded-full bg-[#F5EFE6] border border-[#E5D7C7] text-[#76685F] text-[11px] font-bold">
                  Bài {card.lessonNumber}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {/* Audio Button */}
              <button
                type="button"
                onClick={(e) => handlePlayAudio(e, card.pattern)}
                className={`p-2.5 rounded-full transition-all cursor-pointer ${
                  isPlayingAudio
                    ? "bg-[#C65D4B] text-white animate-bounce"
                    : "bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#56423E] border border-[#E5D7C7]"
                }`}
                title="Phát âm mẫu ngữ pháp"
              >
                <Volume2 className="w-4 h-4" />
              </button>

              {/* Favorite Button */}
              {onToggleFavorite && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFavorite(card.grammarId);
                  }}
                  className={`p-2.5 rounded-full transition-all cursor-pointer ${
                    isFavorite
                      ? "bg-rose-50 text-rose-500 border border-rose-200"
                      : "bg-[#F5EFE6] hover:bg-rose-50 text-[#76685F] hover:text-rose-500 border border-[#E5D7C7]"
                  }`}
                  title="Yêu thích"
                >
                  <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-500 text-rose-500" : ""}`} />
                </button>
              )}
            </div>
          </div>

          {/* Center Main Content: Grammar Pattern */}
          <div className="my-auto text-center space-y-4 py-8 z-10">
            <span className="text-xs font-serif text-[#C65D4B] uppercase tracking-[0.25em] font-extrabold block">
              ✦ Mẫu Ngữ Pháp ✦
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#231917] tracking-tight font-jp leading-tight">
              {card.pattern}
            </h2>

            {/* Hint pill */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFF0ED] border border-[#F9CDC5] text-[#C65D4B] text-xs font-medium">
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Chạm hoặc bấm Spacebar để lật xem ý nghĩa & cấu trúc</span>
            </div>
          </div>

          {/* Bottom Card Footer */}
          <div className="flex items-center justify-between text-xs text-[#8B6F5A] border-t border-[#E8DFD1] pt-4 z-10">
            <span className="font-mono font-bold">
              {cardIndex} / {totalCards}
            </span>
            <div className="flex items-center gap-1 font-bold text-[#C65D4B]">
              <span>Lật thẻ</span>
              <RotateCcw className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>

        {/* ==================== BACK OF FLASHCARD ==================== */}
        <div
          className={`absolute inset-0 w-full h-full rounded-[32px] border-2 bg-gradient-to-br from-[#FFFDF9] via-[#FAF5EE] to-[#F7EFE6] p-6 sm:p-8 flex flex-col justify-between shadow-lg rotate-y-180 backface-hidden ${
            !isFlipped ? "pointer-events-none" : "border-[#C65D4B]/40"
          }`}
        >
          {/* Top Header */}
          <div className="flex items-center justify-between z-10 pb-2 border-b border-[#E8DFD1]">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#C65D4B] text-white text-[11px] font-extrabold font-serif">
                JLPT {card.levelCode || "N5"}
              </span>
              <span className="text-xs font-bold text-[#C65D4B] font-jp">{card.pattern}</span>
            </div>

            <button
              type="button"
              onClick={(e) => handlePlayAudio(e, card.pattern)}
              className="p-2 rounded-full bg-[#F5EFE6] hover:bg-[#E8DCCF] text-[#56423E] border border-[#E5D7C7] transition-all"
            >
              <Volume2 className="w-4 h-4" />
            </button>
          </div>

          {/* Main Details Body */}
          <div className="flex-1 overflow-y-auto space-y-4 my-3 pr-1 scrollbar-thin z-10 text-left">
            {/* 1. Meaning in Vietnamese */}
            <div className="bg-[#FFF5F2] border border-[#F9CDC5] rounded-2xl p-4 space-y-1">
              <span className="text-[10px] font-serif font-black text-[#C65D4B] tracking-wider uppercase block">
                Ý nghĩa tiếng Việt
              </span>
              <h3 className="text-lg sm:text-xl font-black text-[#C65D4B]">{card.meaning}</h3>
            </div>

            {/* 2. Structure / Formula */}
            <div className="bg-white border border-[#E8DCCF] rounded-2xl p-3.5 space-y-1">
              <span className="text-[10px] font-bold text-[#8B6F5A] uppercase tracking-wider block flex items-center gap-1">
                <BookOpen className="w-3 h-3 text-[#C65D4B]" /> Cấu trúc ngữ pháp
              </span>
              <p className="text-xs sm:text-sm font-extrabold text-[#231917] font-mono bg-[#FAF6EE] p-2 rounded-xl border border-[#E5D7C7]">
                {card.structure}
              </p>
            </div>

            {/* 3. Explanation & Usage Notes */}
            {card.explanation && (
              <div className="bg-white border border-[#E8DCCF] rounded-2xl p-3.5 space-y-1">
                <span className="text-[10px] font-bold text-[#8B6F5A] uppercase tracking-wider block flex items-center gap-1">
                  <Lightbulb className="w-3 h-3 text-amber-500" /> Giải thích & Cách dùng
                </span>
                <p className="text-xs text-[#56423E] leading-relaxed font-medium">{card.explanation}</p>
              </div>
            )}

            {/* 4. Example Sentences */}
            {card.examples && card.examples.length > 0 && (
              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-extrabold text-[#8B6F5A] uppercase tracking-wider block">
                  Ví dụ minh họa ({card.examples.length})
                </span>
                <div className="space-y-2">
                  {card.examples.slice(0, 3).map((ex, idx) => (
                    <div
                      key={idx}
                      className="bg-white/90 border border-[#E8DCCF] hover:border-[#C65D4B]/30 rounded-xl p-3 text-xs space-y-1 transition-colors flex items-start justify-between gap-2"
                    >
                      <div className="space-y-0.5 flex-1">
                        <p className="font-jp font-bold text-[#231917] text-xs sm:text-sm">
                          {ex.furiganaText || ex.japaneseText}
                        </p>
                        <p className="text-[#C65D4B] font-medium text-[11px]">{ex.meaningVi}</p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => handlePlayAudio(e, ex.japaneseText, ex.audioUrl)}
                        className="p-1.5 rounded-lg bg-[#FAF6EE] hover:bg-[#C65D4B] hover:text-white text-[#76685F] transition-colors shrink-0"
                        title="Nghe ví dụ"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Bottom Rating Action Bar (SRS) */}
          {onRate && (
            <div
              className="pt-2 border-t border-[#E8DFD1] grid grid-cols-3 gap-2 z-20"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => onRate("AGAIN")}
                className="py-2.5 px-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-600 font-extrabold text-xs transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer shadow-2xs active:scale-95"
              >
                <div className="flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  <span>Chưa thuộc</span>
                </div>
                <span className="text-[10px] opacity-75 font-normal">Phím 1</span>
              </button>

              <button
                type="button"
                onClick={() => onRate("GOOD")}
                className="py-2.5 px-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-700 font-extrabold text-xs transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer shadow-2xs active:scale-95"
              >
                <div className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Tạm nhớ</span>
                </div>
                <span className="text-[10px] opacity-75 font-normal">Phím 2</span>
              </button>

              <button
                type="button"
                onClick={() => onRate("EASY")}
                className="py-2.5 px-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-extrabold text-xs transition-all flex flex-col items-center justify-center gap-0.5 cursor-pointer shadow-2xs active:scale-95"
              >
                <div className="flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Đã thuộc</span>
                </div>
                <span className="text-[10px] opacity-75 font-normal">Phím 3</span>
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
