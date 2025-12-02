import { useQuery } from "@tanstack/react-query";
import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "../../store/store";
import { getUserDataService } from "../usersDataServices/getUserDataService";


const useUserDataServices = (userId: string) => {
  const { accessToken } = useSelector((state: RootState) => state.userSession);

  const userDataRequest = useQuery({
    queryKey: ["user-details", userId],
    queryFn: async () => {
      const res = await getUserDataService(userId);
      return res.data;
    },
    enabled: Boolean(accessToken),
  });

  return {
    ...userDataRequest
  };
};

export default useUserDataServices;