"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Illustration } from "./Illustration";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import type { Story } from "@/lib/storyGenerator";
import type { Goal } from "@/lib/goals";
import { paginateSegments } from "@/lib/paginate";

interface BookReaderProps {
  story: Story;
  goal: Goal;
  name: string;
  age: string;
  onFinish: () => void;
}

/** 翻页式绘本阅读器：每页一插画一短文，左右翻页 + 进度 */
export function BookReader({
  story,
  goal,
  name,
  age,
  onFinish,
}: BookReaderProps) {
  const pages = paginateSegments(story.segments);
  const [pageIndex, setPageIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const current = pages[pageIndex];
  const total = pages.length;

  function goNext() {
    if (pageIndex < total - 1) {
      setDirection(1);
      setPageIndex((p) => p + 1);
    } else {
      onFinish();
    }
  }

  function goPrev() {
    if (pageIndex > 0) {
      setDirection(-1);
      setPageIndex((p) => p - 1);
    }
  }

  // 翻页动画变体
  const pageVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  const isLast = pageIndex === total - 1;

  return (
    <div className="mx-auto max-w-2xl px-4 py-6 sm:px-6">
      {/* 顶部：标题 + 进度 */}
      <div className="mb-6 text-center">
        <span className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
          <Sparkles className="h-3 w-3" />
          {story.goal}
        </span>
        <h1 className="text-lg font-extrabold tracking-tight text-foreground sm:text-xl">
          {story.title}
        </h1>
        <p className="mt-1 text-xs text-muted-foreground">
          为 {name}（{age} 岁）定制
        </p>
      </div>

      {/* 进度条 */}
      <div className="mb-6">
        <div className="mb-1.5 flex items-center justify-between text-xs text-muted-foreground">
          <span>
            第 {pageIndex + 1} / {total} 页
          </span>
          <span>{Math.round(((pageIndex + 1) / total) * 100)}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: goal.accent }}
            animate={{ width: `${((pageIndex + 1) / total) * 100}%` }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* 绘本卡片：插画 + 文字，翻页动画 */}
      <div className="relative">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={pageIndex}
            custom={direction}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
          >
            <Card className="overflow-hidden border-0 bg-white p-0 shadow-lg">
              {/* 插画 */}
              <div className="p-5 pb-0">
                <Illustration
                  emoji={goal.emoji}
                  accent={goal.accent}
                  gradient={goal.gradient}
                  size="full"
                  seed={pageIndex + 1}
                />
              </div>
              {/* 文字（40~60 字） */}
              <div className="px-7 py-7 sm:px-10 sm:py-8">
                <p className="text-center text-lg leading-relaxed text-foreground/90 sm:text-xl">
                  {current.text}
                </p>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* 翻页按钮 */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={goPrev}
          disabled={pageIndex === 0}
          className="rounded-full"
          aria-label="上一页"
        >
          <ChevronLeft className="h-5 w-5" />
        </Button>

        <div className="flex flex-1 justify-center">
          <Button
            size="lg"
            className="min-w-[180px]"
            onClick={goNext}
          >
            {isLast ? (
              <>
                故事讲完了
                <ChevronRight className="ml-2 h-4 w-4" />
              </>
            ) : (
              <>
                下一页
                <ChevronRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={goNext}
          disabled={isLast}
          className="rounded-full"
          aria-label="下一页"
        >
          <ChevronRight className="h-5 w-5" />
        </Button>
      </div>

      {/* 移动端：页码圆点 */}
      <div className="mt-5 flex justify-center gap-1.5">
        {pages.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > pageIndex ? 1 : -1);
              setPageIndex(i);
            }}
            className="h-1.5 rounded-full transition-all"
            style={{
              width: i === pageIndex ? 20 : 6,
              backgroundColor: i === pageIndex ? goal.accent : "rgb(0 0 0 / 0.12)",
            }}
            aria-label={`第 ${i + 1} 页`}
          />
        ))}
      </div>
    </div>
  );
}
