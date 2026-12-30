import { Award, Flame, Target, Trophy, type LucideIcon } from "lucide-react"

const ICONS: Record<string, LucideIcon> = {
  target: Target,
  trophy: Trophy,
  flame: Flame,
}

export function AchievementIcon({ name, size = 12 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? Award
  return <Icon size={size} />
}