"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getGoal } from "@/lib/goals";
import type { Story } from "@/lib/storyGenerator";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { GeneratingScreen } from "@/components/story/GeneratingScreen";
import { OpeningScreen } from "@/components/story/OpeningScreen";
import { BookReader } from "@/components/story/BookReader";
import { EndingScreen } from "@/components/story/EndingScreen";

type Phase = "generating" | "opening" | "reading" | "ended";

export default function StoryPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-soft-pulse rounded-full bg-primary/30" />
        </div>
      }
    >
      <StoryContent />
    </Suspense>
  );
}

function StoryContent() {
  const searchParams = useSearchParams();
  const goalId = searchParams.get("goal") ?? "";
  const name = searchParams.get("name") ?? "";
  const age = searchParams.get("age") ?? "";

  const goal = goalId ? getGoal(goalId) : undefined;

  const [story, setStory] = useState<Story | null>(null);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState<Phase>("generating");
  const paramsValid = !!goal && !!name.trim() && !!age;

  // 后台预取故事数据（与 AI 等待动画并行）
  useEffect(() => {
    if (!paramsValid) return;
    const params = new URLSearchParams({ goal: goalId, name, age });
    fetch(`/api/story?${params.toString()}`)
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || "故事生成失败，请稍后再试");
        }
        return res.json();
      })
      .then((data: Story) => setStory(data))
      .catch((err) => setError(err instanceof Error ? err.message : "故事生成失败"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 缺参数
  if (!paramsValid) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
        <span className="mb-4 text-5xl">🧭</span>
        <h1 className="mb-2 text-xl font-bold">信息不完整</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          请从开始一步步来，这样才能生成专属故事。
        </p>
        <Button asChild>
          <Link href="/goals">重新开始</Link>
        </Button>
      </main>
    );
  }

  // 错误态
  if (error) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
        <span className="mb-4 text-5xl">😿</span>
        <h1 className="mb-2 text-xl font-bold">故事没能生成</h1>
        <p className="mb-6 text-sm text-muted-foreground">{error}</p>
        <Button asChild>
          <Link href="/goals">重新开始</Link>
        </Button>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen pb-10">
      {/* 柔和背景光 */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: goal!.accent }}
        />
      </div>

      {/* 顶栏：返回（仅 reading/ended 阶段显示） */}
      {phase !== "generating" && phase !== "opening" && (
        <div className="mx-auto max-w-2xl px-4 pt-6 sm:px-6">
          <Button
            asChild
            variant="ghost"
            size="sm"
            className="-ml-2 text-muted-foreground"
          >
            <Link href={`/profile?goal=${goalId}&name=${encodeURIComponent(name)}&age=${age}`}>
              <ArrowLeft className="mr-1 h-4 w-4" />
              返回修改
            </Link>
          </Button>
        </div>
      )}

      {/* 阶段切换 */}
      <AnimatePresence mode="wait">
        {phase === "generating" && (
          <GeneratingScreen
            key="generating"
            goalEmoji={goal!.emoji}
            name={name}
            duration={16000}
            onComplete={() => setPhase("opening")}
          />
        )}

        {phase === "opening" && story && (
          <OpeningScreen
            key="opening"
            emoji={goal!.emoji}
            title={story.title}
            goal={story.goal}
            name={name}
            age={age}
            onOpen={() => setPhase("reading")}
          />
        )}

        {phase === "reading" && story && (
          <BookReader
            key="reading"
            story={story}
            goal={goal!}
            name={name}
            age={age}
            onFinish={() => setPhase("ended")}
          />
        )}

        {phase === "ended" && story && (
          <EndingScreen
            key="ended"
            story={story}
            goal={goal!}
            name={name}
            onReread={() => setPhase("opening")}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
