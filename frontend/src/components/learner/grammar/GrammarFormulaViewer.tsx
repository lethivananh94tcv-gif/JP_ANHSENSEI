"use client";

import React from "react";

interface GrammarFormulaViewerProps {
  structure?: string;
  pattern?: string;
  className?: string;
  compact?: boolean;
}

interface FormulaRow {
  label: string;
  form: string;
  connector: string;
  ending: string;
}

/**
 * Parses raw grammar formula strings into clean, structured table rows.
 * Separates Verbs (V), Adjectives (A), Nouns (N) and transformations (->) into clear tabular rows.
 */
function parseFormulaToRows(text: string): FormulaRow[] {
  if (!text) return [];

  const clean = text
    .replace(/自動詞/g, "Động từ (tự)")
    .replace(/他動詞/g, "Động từ (tha)")
    .replace(/可能形/g, "Thể khả năng")
    .replace(/受身形/g, "Thể bị động")
    .replace(/使役形/g, "Thể sai khiến")
    .replace(/意向形/g, "Thể ý định")
    .replace(/条件形/g, "Thể điều kiện")
    .replace(/動詞の/g, "Động từ ")
    .replace(/動詞/g, "Động từ")
    .replace(/形容詞/g, "Tính từ")
    .replace(/名詞/g, "Danh từ")
    .replace(/普通形/g, "Thể thông thường");

  // Split multi-rule formulas by '|', '\n', '&'
  const rawRows = clean.split(/(?:\||\n|&)/).map((r) => r.trim()).filter(Boolean);
  const rows: FormulaRow[] = [];

  for (const rawRow of rawRows) {
    // Case 1: Transformation formula e.g. "V-ます -> V-る"
    if (rawRow.includes("->") || rawRow.includes("→")) {
      const parts = rawRow.split(/(?:->|→)/).map((p) => p.trim());
      rows.push({
        label: "Biến đổi thể",
        form: parts[0] || "",
        connector: "➔",
        ending: parts[1] || "",
      });
      continue;
    }

    // Case 2: Formula with '+' separator e.g. "V-た / V-ない + ほう が いい です"
    if (rawRow.includes("+")) {
      const parts = rawRow.split("+").map((p) => p.trim());
      const leftPart = parts[0] || "";
      const rightPart = parts.slice(1).join(" + ");

      // Detect word class label
      let label = "Công thức";
      if (leftPart.includes("V") || leftPart.toLowerCase().includes("động từ")) {
        label = "Động từ (V)";
      } else if (leftPart.includes("A-い") || leftPart.includes("〜い") || leftPart.includes("い-adj")) {
        label = "Tính từ đuôi い";
      } else if (leftPart.includes("A-な") || leftPart.includes("〜な") || leftPart.includes("な-adj")) {
        label = "Tính từ đuôi な";
      } else if (leftPart.startsWith("N") || leftPart.toLowerCase().includes("danh từ")) {
        label = "Danh từ (N)";
      }

      rows.push({
        label,
        form: leftPart,
        connector: "+",
        ending: rightPart,
      });
      continue;
    }

    // Case 3: Plain rule e.g. "N1 は N2 です"
    rows.push({
      label: "Cấu trúc",
      form: rawRow,
      connector: "",
      ending: "",
    });
  }

  return rows;
}

/**
 * Creative, Visual Grammar Formula Table Viewer.
 * Displays formulas in a structured table separating Verbs (V), Adjectives (A), Nouns (N) clearly.
 */
export default function GrammarFormulaViewer({
  structure,
  pattern,
  className = "",
  compact = false,
}: GrammarFormulaViewerProps) {
  const rawText = structure || pattern || "";
  if (!rawText.trim()) return null;

  const rows = parseFormulaToRows(rawText);

  // If single simple rule without multi-rows, render compact inline badges
  const isMultiRow = rows.length > 1 || rawText.includes("->") || rawText.includes("→") || rawText.includes("|") || rawText.includes("/");

  if (!isMultiRow || compact) {
    return (
      <div className={`inline-flex flex-wrap items-center gap-1.5 ${className}`}>
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="inline-flex items-center gap-1">
            <span className="font-jp font-black text-amber-900 bg-amber-100 border border-amber-300 px-2 py-0.5 rounded-lg text-xs font-mono">
              {row.form}
            </span>
            {row.connector && (
              <span className="text-[#C65D4B] font-black text-xs px-0.5">
                {row.connector}
              </span>
            )}
            {row.ending && (
              <span className="font-jp font-black text-emerald-900 bg-emerald-100 border border-emerald-300 px-2 py-0.5 rounded-lg text-xs font-mono">
                {row.ending}
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }

  // Structured Table View for Multi-word class / Multi-rule Formulas
  return (
    <div className={`w-full overflow-hidden rounded-xl border border-[#C65D4B]/30 bg-[#1F1715] shadow-md my-2 ${className}`}>
      <table className="w-full text-left text-xs border-collapse">
        <thead>
          <tr className="bg-[#2B201D] border-b border-[#C65D4B]/20 text-[#F59E0B] font-black uppercase text-[10px] tracking-wider">
            <th className="py-2 px-3">Loại từ / Đối tượng</th>
            <th className="py-2 px-3">Dạng chia (Form)</th>
            <th className="py-2 px-1 text-center">Nối</th>
            <th className="py-2 px-3">Phần ngữ pháp đi kèm</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E8DCCF]/10 font-medium text-white">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-white/5 transition-colors">
              <td className="py-2 px-3 text-[#F59E0B] font-extrabold whitespace-nowrap">
                {row.label}
              </td>
              <td className="py-2 px-3 font-jp font-bold text-amber-200">
                <span className="bg-amber-950/80 border border-amber-500/40 px-2 py-0.5 rounded-md inline-block font-mono text-xs">
                  {row.form}
                </span>
              </td>
              <td className="py-2 px-1 text-center font-black text-[#C65D4B]">
                {row.connector || "➔"}
              </td>
              <td className="py-2 px-3 font-jp font-bold text-emerald-300">
                {row.ending ? (
                  <span className="bg-emerald-950/80 border border-emerald-500/40 px-2 py-0.5 rounded-md inline-block font-mono text-xs">
                    {row.ending}
                  </span>
                ) : (
                  <span className="text-gray-400 italic text-[11px]">-</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
