"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getGoal } from "@/lib/goals";
import type { Story } from "@/lib/storyGenerator";
import {
  ArrowLeft,
  RefreshCw,
  Lightbulb,
  CheckCircle2,
  BookOpen,
  Sparkles,
  MessageCircle,
  Moon,
} from "lucide-react";

type Phase = "opening" | "storytelling" | "ended";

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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState<Phase>("opening");
  const [revealedCount, setRevealedCount] = useState(1);

  const latestRef = useRef<HTMLDivElement>(null);
  const paramsValid = !!goal && !!name.trim() && !!age;

  async function fetchStory() {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ goal: goalId, name, age });
      const res = await fetch(`/api/story?${params.toString()}`);
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "故事生成失败，请稍后再试");
      }
      await new Promise((r) => setTimeout(r, 600));
      const data = (await res.json()) as Story;
      setStory(data);
      setPhase("opening");
      setRevealedCount(1);
    } catch (err) {
      setError(err instanceof Error ? err.message : "故事生成失败");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (paramsValid) fetchStory();
    else setLoading(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 分步揭示：滚动到最新段落
  useEffect(() => {
    if (phase === "storytelling" && latestRef.current) {
      latestRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [revealedCount, phase]);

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

  return (
    <main className="relative min-h-screen pb-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: goal!.accent }}
        />
      </div>

      <div className="mx-auto max-w-2xl px-6 py-10">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground">
          <Link href={`/profile?goal=${goalId}&name=${encodeURIComponent(name)}&age=${age}`}>
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回修改
          </Link>
        </Button>

        {/* 加载态 */}
        {loading && <LoadingState goalEmoji={goal!.emoji} name={name} />}

        {/* 错误态 */}
        {!loading && error && (
          <Card className="p-8 text-center">
            <span className="mb-4 block text-5xl">😿</span>
            <h2 className="mb-2 text-lg font-bold">故事没能生成</h2>
            <p className="mb-6 text-sm text-muted-foreground">{error}</p>
            <Button onClick={fetchStory}>
              <RefreshCw className="mr-2 h-4 w-4" />
              再试一次
            </Button>
          </Card>
        )}

        {/* 开场仪式 */}
        {!loading && !error && story && phase === "opening" && (
          <Opening
            emoji={goal!.emoji}
            title={story.title}
            goal={story.goal}
            name={name}
            age={age}
            onOpen={() => setPhase("storytelling")}
          />
        )}

        {/* 故事讲述 / 讲完 */}
        {!loading && !error && story && phase !== "opening" && (
          <article className="animate-fade-in">
            {/* 插画横幅 */}
            <IllustrationBanner
              emoji={goal!.emoji}
              accent={goal!.accent}
              gradient={goal!.gradient}
            />

            {/* 目标 + 标题 */}
            <div className="mb-8 text-center">
              <span className="mb-3 inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <Sparkles className="h-3.5 w-3.5" />
                成长目标 · {story.goal}
              </span>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                {story.title}
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                为 {name}（{age} 岁）定制
              </p>
            </div>

            {/* 故事内容（分步揭示） */}
            <section className="mb-8">
              <SectionTitle icon={BookOpen} text="故事时间" />
              <div className="space-y-4">
                {story.segments.slice(0, revealedCount).map((seg, i) => {
                  const isLatest = i === revealedCount - 1;
                  return (
                    <Card
                      key={i}
                      ref={isLatest ? latestRef : undefined}
                      className="animate-fade-in border-border/60 bg-white/80 p-5"
                    >
                      <div className="flex gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                          {i + 1}
                        </span>
                        <p className="leading-relaxed text-foreground/90">{seg}</p>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </section>

            {/* 讲述中：继续按钮 */}
            {phase === "storytelling" && (
              <div className="mb-8 flex flex-col items-center gap-2">
                {revealedCount < story.segments.length ? (
                  <Button
                    size="lg"
                    className="w-full max-w-xs"
                    onClick={() => setRevealedCount((c) => c + 1)}
                  >
                    <BookOpen className="mr-2 h-4 w-4" />
                    继续讲故事
                  </Button>
                ) : (
                  <Button
                    size="lg"
                    variant="secondary"
                    className="w-full max-w-xs"
                    onClick={() => setPhase("ended")}
                  >
                    <Moon className="mr-2 h-4 w-4" />
                    故事讲完了
                  </Button>
                )}
                <p className="text-xs text-muted-foreground">
                  {revealedCount} / {story.segments.length} 段
                </p>
              </div>
            )}

            {/* 讲完后的内容 */}
            {phase === "ended" && (
              <div className="animate-fade-in space-y-8">
                {/* 过渡分隔 */}
                <div className="flex items-center gap-3 py-2 text-center">
                  <div className="h-px flex-1 bg-border" />
                  <span className="text-sm text-muted-foreground">故事讲完了 🌙</span>
                  <div className="h-px flex-1 bg-border" />
                </div>

                {/* 家长建议 */}
                <section>
                  <SectionTitle icon={Lightbulb} text="家长建议" />
                  <Card className="bg-amber-50/80 p-6">
                    <ul className="space-y-3">
                      {story.parentAdvice.map((tip, i) => (
                        <li key={i} className="flex gap-3">
                          <span className="mt-0.5 text-lg">💡</span>
                          <p className="text-sm leading-relaxed text-foreground/90">{tip}</p>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </section>

                {/* 现实互动建议 */}
                <section>
                  <SectionTitle icon={MessageCircle} text="讲完故事，这样聊" />
                  <Card className="bg-rose-50/80 p-6">
                    <div className="flex gap-3">
                      <span className="mt-0.5 text-xl">🤝</span>
                      <p className="text-sm leading-relaxed text-foreground/90">
                        {story.realLifeInteraction}
                      </p>
                    </div>
                  </Card>
                </section>

                {/* 今日小任务 */}
                <section>
                  <SectionTitle icon={CheckCircle2} text="今日小任务" />
                  <Card
                    className="relative overflow-hidden p-6 text-primary-foreground"
                    style={{ backgroundColor: goal!.accent }}
                  >
                    <div className="absolute -right-6 -top-6 text-7xl opacity-20">✨</div>
                    <p className="relative text-base font-medium leading-relaxed">
                      {story.todayTask}
                    </p>
                  </Card>
                </section>

                {/* 再来一个 */}
                <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                  <Button asChild variant="outline" className="flex-1">
                    <Link href="/goals">
                      <RefreshCw className="mr-2 h-4 w-4" />
                      换个成长目标
                    </Link>
                  </Button>
                  <Button asChild className="flex-1">
                    <Link href="/">回到首页</Link>
                  </Button>
                </div>
              </div>
            )}
          </article>
        )}
      </div>
    </main>
  );
}

function SectionTitle({
  icon: Icon,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
}) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <Icon className="h-4 w-4 text-primary" />
      <h2 className="text-sm font-bold tracking-wide text-foreground">{text}</h2>
      <div className="ml-2 h-px flex-1 bg-border" />
    </div>
  );
}

function IllustrationBanner({
  emoji,
  accent,
  gradient,
}: {
  emoji: string;
  accent: string;
  gradient: string;
}) {
  return (
    <div
      className={`mb-8 flex h-44 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${gradient} shadow-sm`}
    >
      <div className="relative flex items-center justify-center">
        <div
          className="absolute h-28 w-28 rounded-full blur-xl"
          style={{ backgroundColor: accent, opacity: 0.35 }}
        />
        <span className="relative text-7xl drop-shadow-sm">{emoji}</span>
      </div>
    </div>
  );
}

function Opening({
  emoji,
  title,
  goal,
  name,
  age,
  onOpen,
}: {
  emoji: string;
  title: string;
  goal: string;
  name: string;
  age: string;
  onOpen: () => void;
}) {
  return (
    <div className="fixed inset-0 z-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-indigo-950 via-indigo-900 to-indigo-800 px-6">
      {/* 星星 */}
      <div className="pointer-events-none absolute inset-0">
        {[
          { t: "10%", l: "16%", d: "0s" },
          { t: "18%", l: "78%", d: "0.6s" },
          { t: "26%", l: "40%", d: "1.2s" },
          { t: "14%", l: "58%", d: "0.3s" },
          { t: "32%", l: "12%", d: "0.9s" },
          { t: "22%", l: "90%", d: "1.5s" },
        ].map((s, i) => (
          <span
            key={i}
            className="absolute h-1.5 w-1.5 animate-soft-pulse rounded-full bg-amber-100/80"
            style={{ top: s.t, left: s.l, animationDelay: s.d }}
          />
        ))}
      </div>

      <div className="relative flex max-w-md flex-col items-center text-center animate-fade-in">
        <p className="mb-8 text-sm tracking-[0.3em] text-amber-100/60">夜幕降临了</p>

        <div className="mb-8 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-amber-50 to-amber-200 shadow-[0_0_70px_24px_rgba(255,200,120,0.3)]">
          <span className="text-6xl">{emoji}</span>
        </div>

        <p className="mb-3 text-lg text-amber-100/90">今晚的故事，要开始了</p>
        <h1 className="mb-3 text-2xl font-extrabold leading-snug text-amber-50 sm:text-3xl">
          {title}
        </h1>
        <p className="mb-10 text-sm text-amber-100/60">
          为 {name}（{age} 岁）定制 · 成长目标：{goal}
        </p>

        <Button size="lg" className="px-10" onClick={onOpen}>
          <BookOpen className="mr-2 h-4 w-4" />
          翻开故事
        </Button>
      </div>
    </div>
  );
}

function LoadingState({
  goalEmoji,
  name,
}: {
  goalEmoji: string;
  name: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
        <div className="absolute inset-0 animate-soft-pulse rounded-full bg-primary/20" />
        <span className="relative animate-soft-pulse text-6xl">{goalEmoji}</span>
      </div>
      <h2 className="mb-2 text-lg font-bold">正在为 {name} 编写故事…</h2>
      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
        <Sparkles className="h-3.5 w-3.5 animate-soft-pulse text-primary" />
        小小的笔尖正在沙沙作响
      </p>
      <div className="mt-6 flex gap-1.5">
        <span className="h-2.5 w-2.5 animate-soft-pulse rounded-full bg-primary" style={{ animationDelay: "0ms" }} />
        <span className="h-2.5 w-2.5 animate-soft-pulse rounded-full bg-primary" style={{ animationDelay: "200ms" }} />
        <span className="h-2.5 w-2.5 animate-soft-pulse rounded-full bg-primary" style={{ animationDelay: "400ms" }} />
      </div>
    </div>
  );
}
