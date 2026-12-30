import { useQuery } from "@tanstack/react-query";
import { getProfileInfo } from "../api/profile";

export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const response = await getProfileInfo();
      return response; // { status, data } -> data
    },
    staleTime: 0,
  });
};
