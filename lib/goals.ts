export type GoalId =
  | "courage"
  | "emotion"
  | "reading"
  | "sleep"
  | "health";

export interface Goal {
  id: GoalId;
  /** 成长方向关键词（如：勇气），仅作小标签使用 */
  title: string;
  subtitle: string;
  description: string;
  /** 成长结果描述：今晚之后，孩子会出现的具体变化 */
  outcome: string;
  emoji: string;
  /** 卡片渐变背景（暖色调） */
  gradient: string;
  /** 卡片强调色，用于插画与点缀 */
  accent: string;
}

export const goals: Goal[] = [
  {
    id: "courage",
    title: "勇气",
    subtitle: "勇敢迈出第一步",
    description: "帮助孩子敢于表达自己",
    outcome: "今晚之后，孩子会愿意试一次原本害怕的事",
    emoji: "💪",
    gradient: "from-orange-100 to-amber-50",
    accent: "#FF8F4E",
  },
  {
    id: "emotion",
    title: "情绪管理",
    subtitle: "认识心里的小天气",
    description: "帮助孩子认识和表达情绪",
    outcome: "孩子能说出自己当下的心情，而不是只会哭闹",
    emoji: "😊",
    gradient: "from-rose-100 to-pink-50",
    accent: "#F472B6",
  },
  {
    id: "reading",
    title: "阅读兴趣",
    subtitle: "翻开一本神奇的书",
    description: "培养每天阅读习惯",
    outcome: "孩子主动说一句：我还想再听一个",
    emoji: "📚",
    gradient: "from-sky-100 to-cyan-50",
    accent: "#38BDF8",
  },
  {
    id: "sleep",
    title: "睡眠",
    subtitle: "和月亮说晚安",
    description: "建立规律睡前习惯",
    outcome: "孩子带着安心，自己闭上眼睛入睡",
    emoji: "🌙",
    gradient: "from-indigo-100 to-violet-50",
    accent: "#818CF8",
  },
  {
    id: "health",
    title: "健康习惯",
    subtitle: "身体里的小卫士",
    description: "培养生活自理能力",
    outcome: "孩子主动去洗一次手，或多吃一口菜",
    emoji: "🪥",
    gradient: "from-emerald-100 to-green-50",
    accent: "#34D399",
  },
];

export const goalMap: Record<GoalId, Goal> = goals.reduce(
  (acc, g) => ({ ...acc, [g.id]: g }),
  {} as Record<GoalId, Goal>
);

export function getGoal(id: string): Goal | undefined {
  return goalMap[id as GoalId];
}
