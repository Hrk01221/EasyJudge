import { useQuery } from "@tanstack/react-query"
import { getAchievements } from "../api/achievement"

export const useAchievement = (userId?: number) => {
  return useQuery({
    queryKey: ["achievements", userId],
    queryFn: () => getAchievements(userId!),
    enabled: userId !== undefined,
  })
}