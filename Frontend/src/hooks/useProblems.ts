import { useQuery } from "@tanstack/react-query";
import { getProblems } from "../api/problem";

export const useProblems = () => {
  return useQuery({
    queryKey: ["problems"],
    queryFn: getProblems,
  });
};