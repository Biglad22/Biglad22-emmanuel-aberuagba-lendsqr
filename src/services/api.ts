/**
 * @description This is the axios instance used for all http requests
 */
import axios, { type AxiosInstance, AxiosError } from "axios";

const baseURL = (import.meta.env.VITE_API_BASE_URL as string) ?? "";

const api: AxiosInstance = axios.create({
    baseURL,
    timeout: 15000,
    headers: {
        "Content-Type": "application/json",
    },
});

// Attach auth token from localStorage (key: authToken) if present
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("authToken");
        if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Simple response interceptor to forward errors (place to add global handling)
api.interceptors.response.use(
    (response) => response,
    (error: AxiosError) => {
        // Example: handle unauthorized globally
        if (error.response?.status === 401) {
            // optional: clear token, redirect to login, etc.
            // localStorage.removeItem("authToken");
        }
        return Promise.reject(error);
    }
);



export default api;