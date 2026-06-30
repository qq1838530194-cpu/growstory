import { NextResponse } from "next/server";
import { generateStory } from "@/lib/storyGenerator";
import { goalMap } from "@/lib/goals";
import type { GoalId } from "@/lib/goals";

export const runtime = "edge";

function bad(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status });
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const goalId = searchParams.get("goal") as GoalId | null;
  const name = searchParams.get("name") ?? "";
  const ageRaw = searchParams.get("age") ?? "";

  if (!goalId) return bad("缺少成长目标参数 goal");
  if (!(goalId in goalMap)) return bad("未知的成长目标");
  if (!name.trim()) return bad("缺少孩子名字参数 name");

  const age = Number(ageRaw);
  if (!Number.isFinite(age) || age < 1 || age > 14) {
    return bad("年龄参数 age 需为 1-14 之间的数字");
  }

  const story = generateStory({ goalId, name: name.trim(), age });
  return NextResponse.json(story);
}
