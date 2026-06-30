import Link from "next/link";
import { goals } from "@/lib/goals";
import { Card } from "@/components/ui/card";
import { ChevronRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function GoalsPage() {
  return (
    <main className="relative min-h-screen">
      {/* 柔和背景光 */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-20 right-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-6 py-12 sm:py-16">
        <Button asChild variant="ghost" size="sm" className="mb-6 -ml-2 text-muted-foreground">
          <Link href="/">
            <ArrowLeft className="mr-1 h-4 w-4" />
            返回首页
          </Link>
        </Button>

        <header className="mb-10 text-center">
          <span className="mb-3 inline-block rounded-full bg-white/70 px-4 py-1.5 text-sm font-medium text-primary shadow-sm">
            第 1 步
          </span>
          <h1 className="mb-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            今晚，想看到孩子哪一种成长？
          </h1>
          <p className="text-base text-muted-foreground">
            选一个方向，故事会带 ta 慢慢靠近。
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2">
          {goals.map((goal, index) => (
            <Link
              key={goal.id}
              href={`/profile?goal=${goal.id}`}
              className="group animate-fade-in"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <Card
                className={`relative flex h-full flex-col overflow-hidden border-0 bg-gradient-to-br ${goal.gradient} p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
              >
                {/* 顶部：emoji + 关键词小标签 */}
                <div className="mb-4 flex items-center gap-3">
                  <div
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-2xl shadow-sm"
                    style={{ boxShadow: `0 6px 16px -8px ${goal.accent}` }}
                  >
                    {goal.emoji}
                  </div>
                  <span
                    className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold"
                    style={{ color: goal.accent }}
                  >
                    {goal.title}
                  </span>
                </div>

                {/* 主视觉：成长结果描述 */}
                <p className="mb-3 text-lg font-extrabold leading-snug text-foreground">
                  {goal.outcome}
                </p>

                {/* 说明 */}
                <p className="mt-auto text-sm leading-relaxed text-muted-foreground">
                  {goal.description}
                </p>

                <ChevronRight className="absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-foreground/20 transition-all group-hover:translate-x-1 group-hover:text-primary" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
