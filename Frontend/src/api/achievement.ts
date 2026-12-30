import { api } from "./client"

export interface ApiResponse<T> {
  status: string
  data: T
}

export interface Achievement {
  code: string
  name: string
  description: string
  icon: string
  category: string
  unlocked_at: string // ISO date string in JSON
}

export const getAchievements = (userId: number) =>
  api
    .get<ApiResponse<Achievement[]>>(`achievements/${userId}`)
    .then((res) => res.data.data)