import { api } from "./client";

export interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface ContestHistory {
  contest_id: number;
  title: string;
  contest_type: string;
  start_time: string;
  rank: number;
  solved_count: number;
  score: number;
  penalty: number;
  rating_before: number;
  rating_after: number;
}

export const getContestHistory = (userId: number) =>
  api
    .get<ApiResponse<ContestHistory[]>>(`users/${userId}/contests`)
    .then((res) => res.data.data);
