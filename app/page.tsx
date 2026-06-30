import { Hero } from "@/components/home/Hero";
import { TrustBar } from "@/components/home/TrustBar";
import { WhyChoose } from "@/components/home/WhyChoose";
import { GoalSection } from "@/components/home/GoalSection";
import { FinalCTA } from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-background">
      <Hero />
      <TrustBar />
      <WhyChoose />
      <GoalSection />
      <FinalCTA />

      {/* 轻量页脚 */}
      <footer className="border-t border-border/50 py-8 text-center">
        <p className="text-xs text-muted-foreground">
          GrowStory · 每天一个成长故事 · 用 10 分钟陪孩子成长
        </p>
      </footer>
    </main>
  );
}
