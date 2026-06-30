"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Reveal, scaleIn } from "./motion";

export function FinalCTA() {
  return (
    <section className="mx-auto max-w-[1200px] px-6 py-20 sm:py-28">
      <Reveal variants={scaleIn} amount={0.4}>
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-indigo-900 via-indigo-800 to-violet-900 px-8 py-16 text-center shadow-2xl sm:px-16 sm:py-20">
          {/* 装饰光晕 + 星星 */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-amber-300/20 blur-3xl" />
            <div className="absolute -right-10 bottom-0 h-48 w-48 rounded-full bg-primary/30 blur-3xl" />
            <span className="absolute left-[18%] top-[22%] h-1.5 w-1.5 animate-soft-pulse rounded-full bg-amber-200/80" />
            <span className="absolute right-[22%] top-[30%] h-1.5 w-1.5 animate-soft-pulse rounded-full bg-amber-100/70" style={{ animationDelay: "0.8s" }} />
            <span className="absolute left-[70%] bottom-[26%] h-1.5 w-1.5 animate-soft-pulse rounded-full bg-amber-200/70" style={{ animationDelay: "1.4s" }} />
          </div>

          <div className="relative">
            <p className="mb-3 text-4xl">🌙</p>
            <h2 className="mb-3 text-3xl font-extrabold leading-tight text-amber-50 sm:text-4xl">
              今晚，
              <br />
              开始第一本成长故事。
            </h2>
            <p className="mb-10 text-sm text-amber-100/60">
              只需要 10 分钟，陪孩子长大一点点。
            </p>
            <Button asChild size="lg" className="px-10 text-base">
              <Link href="/goals">立即免费体验</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
