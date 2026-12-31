import { useQuery } from "@tanstack/react-query"
import { getUserStatistics } from "../api/userStatistics"

export const useUserStatistics = (userId?: number) => {
  return useQuery({
    queryKey: ["user_activity", userId],
    queryFn: () => getUserStatistics(userId!),
    enabled: userId !== undefined,
  })
}
