"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { goals } from "@/lib/goals";
import { Reveal, fadeUp } from "./motion";

export function GoalSection() {
  return (
    <section className="bg-gradient-to-b from-transparent to-amber-50/60">
      <div className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28">
        <Reveal className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            今天，
            <br className="sm:hidden" />
            希望孩子收获什么？
          </h2>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {goals.map((goal, i) => (
            <Reveal key={goal.id} variants={fadeUp} delay={i * 0.08}>
              <Link href={`/profile?goal=${goal.id}`} className="group block h-full">
                <Card
                  className={`relative h-full overflow-hidden border-0 bg-gradient-to-br ${goal.gradient} p-7 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl`}
                  style={{ boxShadow: `0 10px 30px -16px ${goal.accent}` }}
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-3xl shadow-sm">
                    {goal.emoji}
                  </div>
                  <h3 className="mb-1.5 text-xl font-extrabold text-foreground">
                    {goal.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {goal.description}
                  </p>
                </Card>
              </Link>
            </Reveal>
          ))}

          {/* 第六格：留白引导，保持网格平衡 */}
          <Reveal variants={fadeUp} delay={goals.length * 0.08}>
            <Link
              href="/goals"
              className="group flex h-full min-h-[180px] items-center justify-center rounded-3xl border-2 border-dashed border-primary/30 bg-white/50 p-7 text-center transition-all duration-300 hover:border-primary hover:bg-primary/5"
            >
              <span className="text-sm font-semibold text-primary">
                查看全部目标 →
              </span>
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
