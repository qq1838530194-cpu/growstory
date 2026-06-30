"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

interface OpeningScreenProps {
  emoji: string;
  title: string;
  goal: string;
  name: string;
  age: string;
  onOpen: () => void;
}

/** 开场仪式：夜空全屏，"翻开故事"按钮，用 framer-motion 增强氛围 */
export function OpeningScreen({
  emoji,
  title,
  goal,
  name,
  age,
  onOpen,
}: OpeningScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-indigo-950 via-indigo-900 to-indigo-800 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.4 } }}
    >
      {/* 星星 */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { t: "10%", l: "16%", d: 0 },
          { t: "18%", l: "78%", d: 0.6 },
          { t: "26%", l: "40%", d: 1.2 },
          { t: "14%", l: "58%", d: 0.3 },
          { t: "32%", l: "12%", d: 0.9 },
          { t: "22%", l: "90%", d: 1.5 },
        ].map((s, i) => (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-amber-100/80"
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: s.d }}
            style={{ top: s.t, left: s.l }}
          />
        ))}
      </div>

      <motion.div
        className="relative flex max-w-md flex-col items-center text-center"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.p
          className="mb-8 text-sm tracking-[0.3em] text-amber-100/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          夜幕降临了
        </motion.p>

        <motion.div
          className="mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-amber-50 to-amber-200 shadow-[0_0_70px_24px_rgba(255,200,120,0.3)]"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-6xl">{emoji}</span>
        </motion.div>

        <motion.p
          className="mb-3 text-lg text-amber-100/90"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          今晚的故事，要开始了
        </motion.p>
        <motion.h1
          className="mb-3 text-2xl font-extrabold leading-snug text-amber-50 sm:text-3xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
        >
          {title}
        </motion.h1>
        <motion.p
          className="mb-10 text-sm text-amber-100/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          为 {name}（{age} 岁）定制 · 成长目标：{goal}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <Button size="lg" className="px-10" onClick={onOpen}>
            <BookOpen className="mr-2 h-4 w-4" />
            翻开故事
          </Button>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
