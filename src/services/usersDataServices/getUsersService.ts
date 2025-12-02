import type { UserType } from "../../types/userType";
import api from "../api";

export interface GetUsersParams {
  userName?: string;
  email?: string;
  role?: string;
  phoneNumber?: string;
  dateJoined?: string; // ISO or yyyy-mm-dd
  status?: string;
  page?: number;
  per_page?: number;
}

export interface GetUsersResponse {
  status: "success" | "error";
  page: number;
  per_page: number;
  total: number;
  total_pages: number;
  data: UserType[];
}

/**
 * Fetch users with optional filters and pagination.
 * Params are passed as query params (axios handles encoding).
 */
export const getUsersService = async (params?: GetUsersParams): Promise<GetUsersResponse> => {
  const { data } = await api.get<GetUsersResponse>("/users", { params });
  return data;
};