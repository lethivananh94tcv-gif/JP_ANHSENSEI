"use client";

import React from "react";

interface JapaneseFuriganaTextProps {
  text: string;
  reading?: string;
  className?: string;
  kanjiClassName?: string;
  rubyClassName?: string;
}

/**
 * Context-aware Japanese Furigana Dictionary for automatic Kanji reading injection.
 * Supports N5, N4, and N3 vocabulary, grammar terminology, verbs, nouns, and compound expressions.
 */
const JAPANESE_FURIGANA_DICTIONARY: [RegExp, string][] = [
  // Example-specific & Common Verbs / Nouns
  [/棚/g, "棚（たな）"],
  [/並べます/g, "並（なら）べます"],
  [/並べる/g, "並（なら）べる"],
  [/並べ/g, "並（なら）べ"],
  [/並びます/g, "並（なら）びます"],
  [/本棚/g, "本棚（ほんだな）"],
  [/本/g, "本（ほん）"],

  // Grammar terminology
  [/動詞/g, "動詞（どうし）"],
  [/可能形/g, "可能形（かのうけい）"],
  [/受身形/g, "受身形（うけみけい）"],
  [/使役形/g, "使役形（しえきけい）"],
  [/意向形/g, "意向形（いこうけい）"],
  [/命令形/g, "命令形（めいれいけい）"],
  [/禁止形/g, "禁止形（きんしけい）"],
  [/条件形/g, "条件形（じょうけんけい）"],
  [/辞書形/g, "辞書形（じしょけい）"],
  [/普通形/g, "普通形（ふつうけい）"],
  [/丁寧形/g, "丁寧形（ていねいけい）"],
  [/形容詞/g, "形容詞（けいようし）"],
  [/名詞/g, "名詞（めいし）"],
  [/副詞/g, "副詞（ふくし）"],
  [/助詞/g, "助詞（じょし）"],
  [/尊敬語/g, "尊敬語（そんけいご）"],
  [/謙譲語/g, "謙譲語（けんじょうご）"],
  [/会話/g, "会話（かいわ）"],
  [/習慣/g, "習慣（しゅうかん）"],
  [/目的/g, "目的（もくてき）"],
  [/理由/g, "理由（りゆう）"],
  [/結果/g, "結果（けっか）"],
  [/状態/g, "状態（じょうたい）"],
  [/準備/g, "準備（じゅんび）"],
  [/経験/g, "経験（けいけん）"],
  [/比較/g, "比較（ひかく）"],
  [/感情/g, "感情（かんじょう）"],
  [/許可/g, "許可（きょか）"],
  [/禁止/g, "禁止（きんし）"],
  [/義務/g, "義務（ぎむ）"],
  [/推量/g, "推量（すいりょう）"],
  [/違います/g, "違（ちが）います"],
  [/違いない/g, "違（ちが）いない"],

  // Compound phrases & People
  [/アメリカ人/g, "アメリカ人（じん）"],
  [/ベトナム人/g, "ベトナム人（じん）"],
  [/日本人/g, "日本人（じん）"],
  [/中国語/g, "中国語（ちゅうごくご）"],
  [/日本語/g, "日本語（にほんご）"],
  [/あの\s*人/g, "あの 人（ひと）"],
  [/この\s*人/g, "この 人（ひと）"],
  [/その\s*人/g, "その 人（ひと）"],
  [/どの\s*人/g, "どの 人（ひと）"],
  [/一人/g, "一人（ひとり）"],
  [/二人/g, "二人（ふたり）"],
  [/三人/g, "三人（さんにん）"],
  [/四人/g, "四人（よんにん）"],
  [/五人/g, "五人（ごにん）"],
  [/何人/g, "何人（なにじん）"],
  [/私/g, "私（わたし）"],
  [/学生/g, "学生（がくせい）"],
  [/先生/g, "先生（せんせい）"],
  [/田中/g, "田中（たなか）"],
  [/山田/g, "山田（やまだ）"],
  [/佐藤/g, "佐藤（さとう）"],
  [/鈴木/g, "鈴木（すずき）"],
  [/木村/g, "木村（きむら）"],
  [/会社員/g, "会社員（かいしゃいん）"],
  [/社員/g, "社員（しゃいん）"],
  [/銀行員/g, "銀行員（ぎんこういん）"],
  [/医者/g, "医者（いしゃ）"],
  [/研究者/g, "研究者（けんきゅうしゃ）"],
  [/大学/g, "大学（だいがく）"],
  [/病院/g, "病院（びょういん）"],
  [/誰/g, "誰（だれ）"],
  [/方/g, "方（かた）"],
  [/辞書/g, "辞書（じしょ）"],
  [/雑誌/g, "雑誌（ざっし）"],
  [/新聞/g, "新聞（しんぶん）"],
  [/手帳/g, "手帳（てちょう）"],
  [/名刺/g, "名刺（めいし）"],
  [/時計/g, "時計（とけい）"],
  [/傘/g, "傘（かさ）"],
  [/自動車/g, "自動車（じどうしゃ）"],
  [/部屋/g, "部屋（へや）"],
  [/教室/g, "教室（きょうしつ）"],
  [/食堂/g, "食堂（しょくどう）"],
  [/事務所/g, "事務所（じむしょ）"],
  [/受付/g, "受付（うけつけ）"],
  [/階段/g, "階段（かいだん）"],
  [/国/g, "国（くに）"],
  [/会社/g, "会社（かいしゃ）"],
  [/靴/g, "靴（くつ）"],
  [/売り場/g, "売り場（うりば）"],
  [/日本/g, "日本（にほん）"],
  [/今日/g, "今日（きょう）"],
  [/明日/g, "明日（あした）"],
  [/昨日/g, "昨日（きのう）"],
  [/毎日/g, "毎日（まいにち）"],
  [/朝/g, "朝（あさ）"],
  [/昼/g, "昼（ひる）"],
  [/晩/g, "晩（ばん）"],
  [/夜/g, "夜（よる）"],
  [/今/g, "今（いま）"],
  [/行きます/g, "行（い）きます"],
  [/来ます/g, "来（き）ます"],
  [/帰ります/g, "帰（かえ）ります"],
  [/食べます/g, "食（た）べます"],
  [/飲みます/g, "飲（の）みます"],
  [/買います/g, "買（か）います"],
  [/見ます/g, "見（み）ます"],
  [/聞きます/g, "聞（き）ます"],
  [/書きます/g, "書（か）きます"],
  [/勉強/g, "勉強（べんきょう）"],
  [/音楽/g, "音楽（おんがく）"],
  [/聴き/g, "聴（き）き"],
  [/聴く/g, "聴（き）く"],
  [/聴/g, "聴（き）"],
];

function katakanaToHiragana(str: string): string {
  if (!str) return "";
  return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

/**
 * Align kanjiText with readingText using non-kanji characters as delimiters.
 */
function parseKanjiReadingAlignment(
  kanjiText: string,
  readingText: string
): Array<{ text: string; furigana?: string }> | null {
  if (!kanjiText || !readingText) return null;
  if (!/[\u3400-\u4dbf\u4e00-\u9fff]/.test(kanjiText)) return null;

  // Clean spaces from readingText and kanjiText for robust delimiter searching
  const cleanReading = readingText.replace(/[\s\u3000]+/g, "");
  const cleanKanji = kanjiText.replace(/[\s\u3000]+/g, "");

  if (cleanKanji === cleanReading) return null;

  const kanjiRegex = /([\u3400-\u4dbf\u4e00-\u9fffヶ]+)/g;
  const parts: { isKanji: boolean; str: string }[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = kanjiRegex.exec(cleanKanji)) !== null) {
    if (match.index > lastIdx) {
      parts.push({ isKanji: false, str: cleanKanji.substring(lastIdx, match.index) });
    }
    parts.push({ isKanji: true, str: match[1] });
    lastIdx = kanjiRegex.lastIndex;
  }
  if (lastIdx < cleanKanji.length) {
    parts.push({ isKanji: false, str: cleanKanji.substring(lastIdx) });
  }

  const result: Array<{ text: string; furigana?: string }> = [];
  let readingIdx = 0;

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part.isKanji) {
      const searchTarget = katakanaToHiragana(part.str);
      const foundIdx = cleanReading.indexOf(searchTarget, readingIdx);
      if (foundIdx !== -1) {
        readingIdx = foundIdx + searchTarget.length;
      }
      result.push({ text: part.str });
    } else {
      const nextNonKanji = parts[i + 1];
      let endIdx = cleanReading.length;
      if (nextNonKanji && !nextNonKanji.isKanji) {
        const searchTarget = katakanaToHiragana(nextNonKanji.str);
        const foundNext = cleanReading.indexOf(searchTarget, readingIdx);
        if (foundNext !== -1) {
          endIdx = foundNext;
        } else {
          // Fallback if next delimiter search fails: limit reading length to max 3 hiragana per kanji
          endIdx = Math.min(readingIdx + part.str.length * 3, cleanReading.length);
        }
      }
      const furi = cleanReading.substring(readingIdx, endIdx).trim();
      readingIdx = endIdx;
      if (furi && furi !== part.str) {
        result.push({ text: part.str, furigana: furi });
      } else {
        result.push({ text: part.str });
      }
    }
  }

  return result;
}

function autoInjectFurigana(raw: string): string {
  if (!raw) return "";
  let formatted = raw;
  for (const [regex, replacement] of JAPANESE_FURIGANA_DICTIONARY) {
    formatted = formatted.replace(regex, (match) => {
      if (match.includes("（") || match.includes("(")) return match;
      return replacement;
    });
  }
  return formatted;
}

/**
 * Parses Japanese text with Furigana notation like "動詞（どうし）" or "漢字(かんji)"
 * or aligns text with reading prop, rendering clean <ruby><rt>...</rt></ruby> elements with furigana above Kanji.
 */
export default function JapaneseFuriganaText({
  text,
  reading,
  className = "",
  kanjiClassName = "font-jp font-bold text-inherit",
  rubyClassName = "text-[11px] font-black text-[#C65D4B] select-none leading-none drop-shadow-2xs",
}: JapaneseFuriganaTextProps) {
  if (!text) return null;

  // Attempt 1: Alignment between text and reading if reading is provided
  if (reading && reading !== text) {
    const aligned = parseKanjiReadingAlignment(text, reading);
    if (aligned && aligned.length > 0) {
      return (
        <span className={`font-jp leading-loose ${className}`}>
          {aligned.map((item, idx) =>
            item.furigana ? (
              <ruby key={idx} className={kanjiClassName}>
                {item.text}
                <rt className={rubyClassName}>{item.furigana}</rt>
              </ruby>
            ) : (
              <React.Fragment key={idx}>{item.text}</React.Fragment>
            )
          )}
        </span>
      );
    }
  }

  // Attempt 2: Parse inline bracket notation or dictionary auto-injection
  const formattedText = autoInjectFurigana(text);

  // Regex to match "Kanji（furigana）" or "Kanji(furigana)"
  const rubyRegex = /([一-龯ヶ]+)[（\(]([ぁ-んァ-ヶ]+)[）\)]/g;

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = rubyRegex.exec(formattedText)) !== null) {
    if (match.index > lastIndex) {
      parts.push(formattedText.substring(lastIndex, match.index));
    }

    const kanji = match[1];
    const furigana = match[2];

    parts.push(
      <ruby key={match.index} className={kanjiClassName}>
        {kanji}
        <rt className={rubyClassName}>{furigana}</rt>
      </ruby>
    );

    lastIndex = rubyRegex.lastIndex;
  }

  if (lastIndex < formattedText.length) {
    parts.push(formattedText.substring(lastIndex));
  }

  return <span className={`font-jp leading-loose ${className}`}>{parts}</span>;
}


