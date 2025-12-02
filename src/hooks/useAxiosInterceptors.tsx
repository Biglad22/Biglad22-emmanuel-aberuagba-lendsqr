import React, { useEffect } from "react";
import axios from "axios";
import api from "../services/api";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import {
  setAccessToken,
  setRefreshToken,
  clearUserSession,
} from "../store/Slices/UserSession";


export default function AxiosInterceptors(): null {
  const dispatch = useDispatch<AppDispatch>();
  const session = useSelector((state: RootState) => state.userSession);

  useEffect(() => {
    // Request interceptor: attach current access token from Redux
    const reqId = api.interceptors.request.use(
      (config) => {
        const token = session?.accessToken ?? null;

        if (token && config.headers && config.headers['No-Auth'] !== true) {
          config.headers.Authorization = `Bearer ${token}`;
        } else if (config.headers) {
          delete config.headers.Authorization;
        }

        // No-Auth header helps differentiate requests that need auth token
        if (config.headers['No-Auth']) {
          delete config.headers['No-Auth'];
        }

        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor: read any refreshed tokens and update Redux
    const resId = api.interceptors.response.use(
      (response) => {
        // Look for tokens in common places (headers or response body)
        const headers = response.headers || {};
        const body = (response.data as any) || {};

        const newAccess =
          headers["x-access-token"] ||
          headers["x-accessToken"] ||
          body?.accessToken ||
          body?.token ||
          body?.data?.accessToken;

        const newRefresh =
          headers["x-refresh-token"] ||
          headers["x-refreshToken"] ||
          body?.refreshToken ||
          body?.refresh_token ||
          body?.data?.refreshToken;

        if (newAccess) {
          // Update Redux and localStorage helper if used
          dispatch(setAccessToken(newAccess));
        }
        if (newRefresh) {
          dispatch(setRefreshToken(newRefresh));
        }
        return response;
      },
      (error) => {
        if (axios.isAxiosError(error)) {
          const status = error.response?.status;

          if (status === 401) {
            dispatch(clearUserSession());
          }
        }
        return Promise.reject(error);
      }
    );

    return () => {
      api.interceptors.request.eject(reqId);
      api.interceptors.response.eject(resId);
    };
  }, [dispatch, session?.accessToken]);

  return null;
}