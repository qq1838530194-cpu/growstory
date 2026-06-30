"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RefreshCw, Home, CheckCircle2, MessageCircle, PartyPopper } from "lucide-react";
import type { Story } from "@/lib/storyGenerator";
import type { Goal } from "@/lib/goals";
import { useState } from "react";

interface EndingScreenProps {
  story: Story;
  goal: Goal;
  name: string;
  /** 重新读一遍 */
  onReread: () => void;
}

/** 故事结束页：成长完成 + 家长互动建议 + 今日成长任务 + 完成按钮 */
export function EndingScreen({
  story,
  goal,
  name,
  onReread,
}: EndingScreenProps) {
  const [taskDone, setTaskDone] = useState(false);

  return (
    <div className="mx-auto max-w-2xl px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-8"
      >
        {/* 顶部：完成庆祝 */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.2 }}
            className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-amber-100 to-amber-200 shadow-lg"
          >
            <PartyPopper className="h-10 w-10 text-primary" />
          </motion.div>

          <motion.h1
            className="mb-2 text-2xl font-extrabold text-foreground sm:text-3xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            🎉 今天完成了一次成长
          </motion.h1>

          <motion.p
            className="text-sm text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
          >
            今天培养：<span className="font-bold" style={{ color: goal.accent }}>{goal.title}</span>
          </motion.p>
        </div>

        {/* 分隔 */}
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">陪伴建议</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        {/* 家长互动建议 */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="mb-3 flex items-center gap-2">
            <MessageCircle className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-bold tracking-wide text-foreground">
              家长互动建议
            </h2>
          </div>
          <Card className="bg-rose-50/80 p-6">
            <p className="mb-3 text-sm font-medium text-foreground/70">
              请问孩子：
            </p>
            <p className="text-base font-semibold leading-relaxed text-foreground">
              {story.realLifeInteraction}
            </p>
          </Card>
        </motion.section>

        {/* 今日成长任务 */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
        >
          <div className="mb-3 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-primary" />
            <h2 className="text-sm font-bold tracking-wide text-foreground">
              今日成长任务
            </h2>
          </div>
          <Card
            className="relative overflow-hidden p-6 text-primary-foreground"
            style={{ backgroundColor: goal.accent }}
          >
            <div className="absolute -right-6 -top-6 text-7xl opacity-20">✨</div>
            <p className="relative text-base font-medium leading-relaxed">
              {story.todayTask}
            </p>
          </Card>
        </motion.section>

        {/* 完成按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="flex flex-col items-center gap-4"
        >
          {taskDone ? (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 rounded-full bg-emerald-100 px-6 py-3 text-sm font-bold text-emerald-700"
            >
              <CheckCircle2 className="h-5 w-5" />
              真棒！今天的成长已完成 ✨
            </motion.div>
          ) : (
            <Button
              size="lg"
              className="w-full max-w-xs"
              onClick={() => setTaskDone(true)}
            >
              完成今天的成长
            </Button>
          )}

          {/* 次要操作 */}
          <div className="flex w-full max-w-xs flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="flex-1" onClick={onReread}>
              <RefreshCw className="mr-2 h-4 w-4" />
              再读一遍
            </Button>
            <Button asChild variant="ghost" className="flex-1">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                回到首页
              </Link>
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
