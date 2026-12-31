import { useQuery } from "@tanstack/react-query"
import { getUserActivity } from "../api/userStatistics"

export const useUserActivity = (userId?: number) => {
  return useQuery({
    queryKey: ["user_statistics", userId],
    queryFn: () => getUserActivity(userId!),
    enabled: userId !== undefined,
  })
}
