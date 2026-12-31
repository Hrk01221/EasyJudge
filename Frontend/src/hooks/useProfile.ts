import { useQuery } from "@tanstack/react-query";
import { getProfileInfo } from "../api/profile";

export const useProfile = (userId?: number) => {
  return useQuery({
    queryKey: ["profile" , userId],
    queryFn: () => getProfileInfo(userId!),
    enabled: userId !== undefined,
  });
};
