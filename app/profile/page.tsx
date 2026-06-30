"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getGoal } from "@/lib/goals";
import { ArrowLeft, Wand2 } from "lucide-react";

export default function ProfilePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center">
          <div className="h-8 w-8 animate-soft-pulse rounded-full bg-primary/30" />
        </div>
      }
    >
      <ProfileContent />
    </Suspense>
  );
}

function ProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const goalId = searchParams.get("goal") ?? "";

  const goal = goalId ? getGoal(goalId) : undefined;

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [error, setError] = useState("");

  if (!goal) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
        <span className="mb-4 text-5xl">🤔</span>
        <h1 className="mb-2 text-xl font-bold">还没有选择成长目标</h1>
        <p className="mb-6 text-sm text-muted-foreground">
          请先回到目标页，选一个想练习的方向。
        </p>
        <Button asChild>
          <Link href="/goals">去选择目标</Link>
        </Button>
      </main>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmedName = name.trim();
    const ageNum = Number(age);

    if (!trimmedName) {
      setError("请填写孩子的名字");
      return;
    }
    if (!Number.isFinite(ageNum) || ageNum < 1 || ageNum > 14) {
      setError("请填写 1-14 之间的年龄");
      return;
    }
    setError("");

    const params = new URLSearchParams({
      goal: goal!.id,
      name: trimmedName,
      age: String(ageNum),
    });
    router.push(`/story?${params.toString()}`);
  }

  return (
    <main className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute -top-20 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full blur-3xl opacity-30"
          style={{ backgroundColor: goal.accent }}
        />
      </div>

      <div className="mx-auto max-w-lg px-6 py-12 sm:py-16">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground">
          <Link href="/goals">
            <ArrowLeft className="mr-1 h-4 w-4" />
            重新选择目标
          </Link>
        </Button>

        {/* 已选目标提示 */}
        <div
          className={`mb-8 flex items-center gap-4 rounded-3xl bg-gradient-to-br ${goal.gradient} p-5`}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-3xl shadow-sm">
            {goal.emoji}
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground">已选成长目标</p>
            <p className="text-lg font-extrabold text-foreground">{goal.title}</p>
            <p className="text-sm text-primary">{goal.subtitle}</p>
          </div>
        </div>

        <header className="mb-8">
          <span className="mb-3 inline-block rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium text-primary shadow-sm">
            第 2 步
          </span>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            介绍一下小主角吧
          </h1>
          <p className="mt-2 text-base text-muted-foreground">
            故事会根据孩子的名字和年龄来定制。
          </p>
        </header>

        <Card className="p-7">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2.5">
              <Label htmlFor="name" className="text-base">
                孩子的名字
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="比如：小满"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={12}
                autoComplete="off"
              />
            </div>

            <div className="space-y-2.5">
              <Label htmlFor="age" className="text-base">
                孩子的年龄
              </Label>
              <Input
                id="age"
                type="number"
                inputMode="numeric"
                min={1}
                max={14}
                placeholder="比如：5"
                value={age}
                onChange={(e) => setAge(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">适合 1-14 岁的小朋友</p>
            </div>

            {error && (
              <p className="rounded-xl bg-destructive/10 px-4 py-2.5 text-sm font-medium text-destructive">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full text-base">
              <Wand2 className="mr-2 h-5 w-5" />
              生成故事
            </Button>
          </form>
        </Card>
      </div>
    </main>
  );
}
