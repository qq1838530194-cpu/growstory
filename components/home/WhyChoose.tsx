"use client";

import { Card } from "@/components/ui/card";
import { Reveal, fadeUp } from "./motion";

const ITEMS = [
  {
    emoji: "🎯",
    title: "专属成长",
    desc: "AI 根据年龄生成不同故事。",
  },
  {
    emoji: "❤️",
    title: "亲子陪伴",
    desc: "故事结束提供互动建议。",
  },
  {
    emoji: "📚",
    title: "每天10分钟",
    desc: "让睡前阅读真正帮助成长。",
  },
];

export function WhyChoose() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28">
      <Reveal className="mb-12 text-center">
        <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          为什么越来越多家长选择 GrowStory？
        </h2>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-3">
        {ITEMS.map((item, i) => (
          <Reveal key={item.title} variants={fadeUp} delay={i * 0.1}>
            <Card className="h-full border-border/60 bg-white p-8 text-center transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
                {item.emoji}
              </div>
              <h3 className="mb-2 text-xl font-bold text-foreground">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
