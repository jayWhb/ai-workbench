import axios from "axios";
import type { ApiResponse } from "../types/api";

export async function request<T>(url: string): Promise<T> {
  const response = await axios.get<ApiResponse<T>>(url);
  if (response.data.code !== 0) {
    throw new Error(response.data.message);
  }
  return response.data.data;
}
