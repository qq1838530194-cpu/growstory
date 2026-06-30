/**
 * 把故事段落切分成绘本式的"页"。
 * 每页 40~60 字（按句子边界聚合），适配一页一插画一短文的阅读节奏。
 */

export interface StoryPage {
  /** 这一页的正文（40~60 字） */
  text: string;
  /** 页码，从 1 开始 */
  index: number;
}

/** 句子切分：保留标点，按句号/问号/感叹号断句 */
function splitSentences(paragraph: string): string[] {
  // 匹配：以。！？结尾的句子（含引号内的），保留标点
  const matches = paragraph.match(/[^。！？]*[。！？]+["'"'）]?/g);
  if (!matches) return [paragraph];
  // 把残留的非句末文本也收进来
  const joined = matches.join("");
  if (joined.length < paragraph.length) {
    matches.push(paragraph.slice(joined.length).trim());
  }
  return matches.map((s) => s.trim()).filter(Boolean);
}

/**
 * 把多段 segments 切成页。
 * 规则：按句子聚合，每页目标 40~60 字；单句超长则独立成页。
 */
export function paginateSegments(segments: string[]): StoryPage[] {
  const allSentences = segments.flatMap(splitSentences);
  const pages: string[] = [];
  let buffer = "";

  const MIN = 40;
  const MAX = 60;

  for (const sentence of allSentences) {
    // 单句本身超长，直接独立成页（不再强行合并）
    if (sentence.length >= MAX) {
      if (buffer) {
        pages.push(buffer);
        buffer = "";
      }
      pages.push(sentence);
      continue;
    }

    const candidate = buffer ? buffer + sentence : sentence;

    if (candidate.length >= MIN) {
      // 达到最小阈值就成页
      pages.push(candidate);
      buffer = "";
    } else {
      // 还不够长，继续攒
      buffer = candidate;
    }
  }
  if (buffer) pages.push(buffer);

  return pages.map((text, index) => ({ text, index: index + 1 }));
}
