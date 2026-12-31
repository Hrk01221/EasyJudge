import { api } from "./client";

export interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface Tag {
  name: string;
  slug: string;
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  tags: Tag[];
}

export const getProblems = async (): Promise<Problem[]> => {
  const { data } = await api.get<ApiResponse<Problem[]>>("/problems");
  return data.data;
};