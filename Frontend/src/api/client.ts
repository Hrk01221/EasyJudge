import axios from "axios";
const API = import.meta.env.VITE_API_URL as string;
if (!API) console.error("VITE_API_URL is not set");

export const api = axios.create({
  baseURL: API,
  withCredentials: true, // send and receive cookies
});
