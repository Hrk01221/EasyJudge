import { useQuery } from "@tanstack/react-query"
import { getContestHistory } from "../api/contest"

export const UseContestHistory = (userId?: number) => {
  return useQuery({
    queryKey: ["contest_history", userId],
    queryFn: () => getContestHistory(userId!),
    enabled: userId !== undefined,
  })
}