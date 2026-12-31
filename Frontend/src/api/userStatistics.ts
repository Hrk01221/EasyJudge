import { api } from "./client";

export interface ApiResponse<T> {
  status: string;
  data: T;
}

export interface UserStatistics {
  rating: number;
  max_rating: number;
  best_rank: number | null;
  contests_participated: number;
  problems_solved: number;
  easy_solved: number;
  medium_solved: number;
  hard_solved: number;
  total_submissions: number;
  current_streak: number;
  max_streak: number;
}
export interface UserActivity {
  date: string;
  submissions: number;
  solved: number;
}
export const getUserStatistics = (userId: number) =>
  api
    .get<ApiResponse<UserStatistics>>(`users/${userId}/statistics`)
    .then((res) => res.data.data);

export const getUserActivity = (userId: number) =>
  api
    .get<ApiResponse<UserActivity[]>>(`users/${userId}/activity`)
    .then((res) => res.data.data);
