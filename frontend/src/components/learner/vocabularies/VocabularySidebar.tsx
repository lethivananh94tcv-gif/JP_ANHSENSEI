"use client";

import { StreakData } from "./types";
import { Flame, Trophy, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface VocabularySidebarProps {
  streakData?: StreakData | null;
}

export default function VocabularySidebar({ streakData }: VocabularySidebarProps) {
  const streakDays = streakData?.streakDays ?? 0;

  return (
    <aside aria-label="Bảng thành tích và hộ chiếu học tập" className="w-full space-y-5 sticky top-6">
      <div className="flex items-center gap-2 border-b border-[#DED3C8] pb-2">
        <Trophy className="w-5 h-5 text-amber-500" />
        <h3 className="text-base font-black text-[#231917]">
          Hộ Chiếu & Thành Tích
        </h3>
      </div>

      <div className="flex flex-col gap-5">
        {/* Card 1: 3D Streak Flame Card */}
        <motion.div
          whileHover={{ y: -3, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF3EB] to-[#F5EFE6] border-2 border-[#DED3C8] hover:border-[#C65D4B]/60 rounded-3xl p-5 shadow-md flex items-center justify-between group cursor-pointer"
        >
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-black text-[#8B6F5A] uppercase tracking-wider">
              <Flame className="w-4 h-4 text-[#C65D4B] animate-pulse" />
              <span>Chuỗi Học Tập</span>
            </div>
            <p className="text-xl font-black text-[#231917]">
              {streakDays} <span className="text-xs font-bold text-[#8B6F5A]">ngày liên tiếp</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#C65D4B] to-[#FF8C78] text-white flex items-center justify-center text-2xl shadow-md shadow-[#C65D4B]/30 border border-white/40 group-hover:scale-110 transition-transform">
            🔥
          </div>
        </motion.div>

        {/* Card 2: Proverb Inspiration Card */}
        <motion.div
          whileHover={{ y: -3, scale: 1.02 }}
          transition={{ type: "spring", stiffness: 400, damping: 20 }}
          className="bg-gradient-to-br from-[#FFFDF9] via-[#FAF3EB] to-[#F5EFE6] border-2 border-[#DED3C8] hover:border-[#C65D4B]/60 rounded-3xl p-5 shadow-md space-y-2 text-center flex flex-col justify-center cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-[#C65D4B] mx-auto" />
          <h4 className="text-xs font-black text-[#231917] uppercase tracking-wider">
            Góc Nhắc Nhở Học Tập
          </h4>
          <p className="text-xs text-[#76685F] italic font-medium leading-relaxed">
            &ldquo;Keizoku wa chikara nari&rdquo;
            <br />
            <span className="not-italic text-[11px] font-black text-[#C65D4B]">Kiên trì chính là sức mạnh.</span>
          </p>
        </motion.div>
      </div>
    </aside>
  );
}
