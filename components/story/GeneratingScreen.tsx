"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Target, PenTool, Palette, Check } from "lucide-react";

interface GeneratingScreenProps {
  goalEmoji: string;
  name: string;
  /** 总预计时长（毫秒），默认 16 秒 */
  duration?: number;
  onComplete: () => void;
}

/** AI 生成等待页：4 个步骤逐个点亮，柔和动画，约 15~20 秒 */
export function GeneratingScreen({
  goalEmoji,
  name,
  duration = 16000,
  onComplete,
}: GeneratingScreenProps) {
  const steps = [
    { icon: Brain, label: "正在了解孩子年龄…", emoji: "🧠" },
    { icon: Target, label: "分析成长目标", emoji: "🎯" },
    { icon: PenTool, label: "创作故事", emoji: "✍️" },
    { icon: Palette, label: "绘制插画", emoji: "🎨" },
  ];

  // 当前激活到第几步（0~3），3 表示全部完成
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const stepDuration = duration / steps.length;
    const timers: ReturnType<typeof setTimeout>[] = [];

    steps.forEach((_, i) => {
      timers.push(
        setTimeout(() => setActiveStep(i + 1), stepDuration * (i + 1))
      );
    });

    // 全部完成后稍作停留再回调
    timers.push(setTimeout(onComplete, duration + 500));

    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center overflow-hidden bg-gradient-to-b from-indigo-950 via-indigo-900 to-violet-900 px-6">
      {/* 漂浮星星 */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { t: "12%", l: "14%", d: "0s" },
          { t: "20%", l: "82%", d: "0.6s" },
          { t: "30%", l: "44%", d: "1.2s" },
          { t: "16%", l: "62%", d: "0.3s" },
          { t: "34%", l: "10%", d: "0.9s" },
          { t: "24%", l: "92%", d: "1.5s" },
          { t: "40%", l: "70%", d: "0.4s" },
        ].map((s, i) => (
          <span
            key={i}
            className="absolute h-1.5 w-1.5 animate-soft-pulse rounded-full bg-amber-100/70"
            style={{ top: s.t, left: s.l, animationDelay: s.d }}
          />
        ))}
      </div>

      <div className="relative w-full max-w-md">
        {/* 顶部主视觉：旋转的 emoji + 光环 */}
        <div className="mb-12 flex flex-col items-center text-center">
          <motion.div
            className="relative mb-6 flex h-28 w-28 items-center justify-center"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-amber-200/30" />
            <div className="absolute inset-2 rounded-full bg-gradient-to-br from-amber-50/90 to-amber-200/80 shadow-[0_0_50px_18px_rgba(255,200,120,0.25)]" />
            <span className="relative text-5xl">{goalEmoji}</span>
          </motion.div>

          <motion.h2
            className="mb-2 text-xl font-extrabold text-amber-50"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            正在为 {name} 定制故事
          </motion.h2>
          <p className="text-sm text-amber-100/50">AI 正在用心创作…</p>
        </div>

        {/* 步骤列表 */}
        <div className="space-y-4">
          {steps.map((step, i) => {
            const done = activeStep > i;
            const active = activeStep === i;
            const pending = activeStep < i;
            return (
              <motion.div
                key={i}
                className="flex items-center gap-4 rounded-2xl bg-white/5 px-5 py-4 ring-1 ring-white/10 backdrop-blur"
                initial={{ opacity: 0.3, x: -10 }}
                animate={{
                  opacity: pending ? 0.35 : 1,
                  x: 0,
                  backgroundColor: done
                    ? "rgba(255,255,255,0.12)"
                    : active
                    ? "rgba(255,143,78,0.15)"
                    : "rgba(255,255,255,0.05)",
                }}
                transition={{ duration: 0.4 }}
              >
                {/* 状态图标 */}
                <div className="flex h-9 w-9 shrink-0 items-center justify-center">
                  {done ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                      className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-400"
                    >
                      <Check className="h-5 w-5 text-white" strokeWidth={3} />
                    </motion.div>
                  ) : active ? (
                    <motion.span
                      className="text-2xl"
                      animate={{ scale: [1, 1.15, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      {step.emoji}
                    </motion.span>
                  ) : (
                    <step.icon className="h-5 w-5 text-amber-100/30" />
                  )}
                </div>

                {/* 文案 */}
                <span
                  className={`flex-1 text-sm font-medium ${
                    done
                      ? "text-amber-50/90"
                      : active
                      ? "text-amber-50"
                      : "text-amber-100/40"
                  }`}
                >
                  {step.label}
                </span>

                {/* 激活态的小进度点 */}
                {active && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <motion.span
                        key={d}
                        className="h-1.5 w-1.5 rounded-full bg-amber-300"
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: d * 0.2,
                        }}
                      />
                    ))}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* 底部预计时间 */}
        <p className="mt-8 text-center text-xs text-amber-100/40">
          预计 15~20 秒
        </p>
      </div>
    </div>
  );
}
