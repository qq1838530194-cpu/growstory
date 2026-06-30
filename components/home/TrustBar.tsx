"use client";

import { Reveal, fadeIn } from "./motion";

/** Mock 信任数据，后续可配置 */
const FAMILIES_COUNT = "1000+";

export function TrustBar() {
  return (
    <section className="border-y border-border/50 bg-white/60">
      <Reveal
        variants={fadeIn}
        amount={0.5}
        className="mx-auto max-w-[1200px] px-6 py-6 text-center"
      >
        <p className="text-sm font-medium text-muted-foreground sm:text-base">
          已有{" "}
          <span className="font-extrabold text-primary">{FAMILIES_COUNT}</span>{" "}
          家庭开始成长
        </p>
      </Reveal>
    </section>
  );
}
