import { keepPreviousData, useQuery } from "@tanstack/react-query";
import React, { useMemo } from "react";
import { getUsersService, type GetUsersParams } from "../usersDataServices/getUsersService";
import { getUsersAnalyticsService } from "../usersDataServices/getUserAnalyticsService";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";

export type UsersFilters = {
  userName?: string;
  email?: string;
  role?: string;
  phoneNumber?: string;
  dateJoined?: string;
  status?: string;
};

type UseUsersServicesParams = {
  filters?: UsersFilters;
  page?: number;
  per_page?: number;
  enabled?: boolean;
};

const useUsersServices = ({ filters, page = 1, per_page = 10, enabled }: UseUsersServicesParams = {}) => {
  const { accessToken } = useSelector((state: RootState) => state.userSession);

  const params = useMemo<GetUsersParams>(() => {
    const p: GetUsersParams = {
      page,
      per_page,
      ...(filters?.userName ? { userName: filters.userName } : {}),
      ...(filters?.email ? { email: filters.email } : {}),
      ...(filters?.role ? { role: filters.role } : {}),
      ...(filters?.phoneNumber ? { phoneNumber: filters.phoneNumber } : {}),
      ...(filters?.dateJoined ? { dateJoined: filters.dateJoined } : {}),
      ...(filters?.status ? { status: filters.status } : {}),
    };
    return p;
  }, [filters, page, per_page]);

  const isEnabled = Boolean(accessToken) && (typeof enabled === "boolean" ? enabled : true);

  const usersAnalyticsRequest = useQuery({
    queryKey: ["users-analytics"],
    queryFn: async () => {
      const res_2 = await getUsersAnalyticsService();
      const analytics = [
        {
          title: "users",
          value: res_2.data.data?.totalUsers || 0,
        },
        {
          title: "active users",
          value: res_2.data.data?.activeUsers || 0,
        },
        {
          title: "users with loans",
          value: res_2.data.data?.usersWithLoans || 0,
        },
        {
          title: "users with savings",
          value: res_2.data.data?.usersWithSavings || 0,
        },
      ];

      return analytics;
    },
    enabled: isEnabled,
  });

  const usersDataRequest = useQuery({
    queryKey: ["users", params, page, per_page],
    queryFn: async () => {
      const res = await getUsersService(params);
      return res;
    },
    enabled: isEnabled,
    placeholderData: keepPreviousData
  });

  return {
    analytics: { ...usersAnalyticsRequest },
    usersData: { ...usersDataRequest },
    params,
  };
};

export default useUsersServices;