import { api } from "./client"

export interface UserProfile {
  id: number;
  user_id: number;
  full_name: string | null;
  location: string | null;
  institution: string | null;
  description: string | null;
  updated_at: string;
}

export const getProfileInfo = ()=>
    api.get<UserProfile>("profile/get-profile").then((res)=>res.data)