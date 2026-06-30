"use client";

import { motion } from "framer-motion";

interface IllustrationProps {
  emoji: string;
  accent: string;
  gradient: string;
  /** 尺寸：full(整页插画) | banner(横幅) | compact(紧凑) */
  size?: "full" | "banner" | "compact";
  /** 每页插画随页码轻微变化的"种子"，让翻页有新插画感 */
  seed?: number;
}

/**
 * 绘本式插画组件：emoji + 渐变背景 + 柔光晕。
 * 通过 seed 微调 emoji 旋转/偏移，让每页插画有微妙差异。
 */
export function Illustration({
  emoji,
  accent,
  gradient,
  size = "banner",
  seed = 0,
}: IllustrationProps) {
  const heightClass =
    size === "full" ? "h-64 sm:h-80" : size === "compact" ? "h-28" : "h-44";
  const emojiSize =
    size === "full" ? "text-8xl" : size === "compact" ? "text-5xl" : "text-7xl";

  // 用 seed 产生轻微的位置/旋转差异
  const rotate = (seed % 2 === 0 ? 1 : -1) * (3 + (seed % 4));
  const offsetX = ((seed * 7) % 5) - 2;

  return (
    <div
      className={`relative flex ${heightClass} w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} shadow-sm`}
    >
      {/* 柔光晕 */}
      <motion.div
        className="absolute h-32 w-32 rounded-full blur-2xl"
        style={{ backgroundColor: accent, opacity: 0.35 }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* emoji 主视觉 */}
      <motion.span
        className={`relative ${emojiSize} drop-shadow-sm`}
        animate={{ rotate, x: offsetX }}
        transition={{ type: "spring", stiffness: 60, damping: 12 }}
      >
        {emoji}
      </motion.span>

      {/* 装饰小点 */}
      <span
        className="absolute left-[15%] top-[20%] h-1.5 w-1.5 rounded-full opacity-50"
        style={{ backgroundColor: accent }}
      />
      <span
        className="absolute right-[20%] bottom-[22%] h-2 w-2 rounded-full opacity-40"
        style={{ backgroundColor: accent }}
      />
    </div>
  );
}
