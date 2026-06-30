"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, Moon } from "lucide-react";
import { fadeUp, scaleIn } from "./motion";

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* 柔和背景：顶部夜空弧 + 底部暖光渐变 */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-[40vh] bg-gradient-to-b from-indigo-900/60 via-indigo-700/20 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-[45vh] bg-gradient-to-t from-amber-100/80 via-amber-50/40 to-transparent" />
        <div className="absolute bottom-1/4 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-80 w-80 translate-x-1/2 rounded-full bg-rose-200/30 blur-3xl" />
      </div>

      {/* 星星点缀 */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[40vh] -z-10">
        <Dot className="left-[12%] top-[18%]" d="0s" />
        <Dot className="left-[28%] top-[10%]" d="0.7s" />
        <Dot className="left-[70%] top-[14%]" d="1.3s" />
        <Dot className="left-[88%] top-[24%]" d="0.4s" />
      </div>

      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:gap-8">
        {/* 左：文案 */}
        <div className="text-center lg:text-left">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-6 inline-flex items-center gap-1.5 rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium text-primary shadow-sm backdrop-blur"
          >
            <Moon className="h-4 w-4" />
            每天一个成长故事
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="mb-6 text-4xl font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem]"
          >
            每一次亲子阅读，
            <br />
            都是一次<span className="text-primary">成长</span>。
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="mx-auto mb-10 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg lg:mx-0"
          >
            AI 根据孩子年龄、兴趣和成长目标，
            <br className="hidden sm:block" />
            创作专属睡前成长故事。
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center gap-3 sm:flex-row lg:justify-start"
          >
            <Button asChild size="lg" className="group w-full px-8 sm:w-auto">
              <Link href="/goals">
                免费开始
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="w-full px-8 sm:w-auto"
            >
              <Link href="/story?goal=sleep&name=%E5%B0%8F%E6%BB%A1&age=5">
                <BookOpen className="mr-2 h-4 w-4" />
                查看示例故事
              </Link>
            </Button>
          </motion.div>
        </div>

        {/* 右：插画 */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.25 }}
          className="relative mx-auto hidden aspect-square w-full max-w-md lg:block"
        >
          <HeroIllustration />
        </motion.div>
      </div>
    </section>
  );
}

/** 绘本感插画：月亮 + 翻开的书 + 星星，纯 CSS/emoji 组合 */
function HeroIllustration() {
  return (
    <div className="relative h-full w-full">
      {/* 主圆背景 */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-100 via-orange-50 to-rose-50 shadow-[0_30px_80px_-20px_rgba(255,143,78,0.35)]" />

      {/* 月亮 */}
      <div className="absolute right-[18%] top-[16%] flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-amber-50 to-amber-200 shadow-[0_0_50px_18px_rgba(255,200,120,0.4)]">
        <span className="text-5xl">🌙</span>
      </div>

      {/* 翻开的书（主视觉） */}
      <div className="absolute left-1/2 top-1/2 flex h-44 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-3xl bg-white shadow-xl">
        <span className="text-8xl">📖</span>
      </div>

      {/* 飘出的小元素 */}
      <span className="absolute left-[14%] top-[42%] text-3xl">⭐</span>
      <span className="absolute right-[12%] bottom-[24%] text-3xl">✨</span>
      <span className="absolute left-[20%] bottom-[18%] text-4xl">🧸</span>
      <span className="absolute right-[22%] top-[40%] text-3xl">☁️</span>

      {/* 柔光圆点 */}
      <div className="absolute left-[10%] top-[30%] h-3 w-3 rounded-full bg-primary/40" />
      <div className="absolute right-[28%] bottom-[14%] h-2 w-2 rounded-full bg-rose-400/50" />
    </div>
  );
}

function Dot({ className, d }: { className?: string; d: string }) {
  return (
    <span
      className={`absolute h-1.5 w-1.5 animate-soft-pulse rounded-full bg-amber-200/80 ${className ?? ""}`}
      style={{ animationDelay: d }}
    />
  );
}
