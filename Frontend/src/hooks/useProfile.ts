import { useQuery } from "@tanstack/react-query";
import { getProfileInfo } from "../api/profile";

export const useProfile = () => {
  return useQuery({
    queryKey: ["profile"],
    queryFn: getProfileInfo,
  });
};