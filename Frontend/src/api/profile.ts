import { api } from "./client"

export interface ApiResponse<T>{
  status: string,
  data: T
}

export interface UserProfile {
  id: number;
  user_id: number;
  full_name: string | null;
  location: string | null;
  institution: string | null;
  description: string | null;
  updated_at: string;
}

export interface UserProfileUpdate {
  full_name: string;
  location: string;
  institution: string;
  description: string;
}

export const getProfileInfo = (userId: number)=>
    api.get<ApiResponse<UserProfile>>(`users/${userId}/profile`).then((res)=>res.data.data)

export const updateProfileInfo = (data: UserProfileUpdate) =>
  api
    .patch<ApiResponse<UserProfile>>("users/update-profile", data)
    .then((res) => res.data.data);