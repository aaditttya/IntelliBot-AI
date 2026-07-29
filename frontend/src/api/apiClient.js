import axios from "axios";

const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000/api",

  headers: {
    "Content-Type": "application/json",
  },

  timeout: 30000,
});

apiClient.interceptors.request.use(
  (config) => {
    const accessToken =
      localStorage.getItem("intellibot_access_token");

    if (accessToken) {
      config.headers.Authorization =
        `Bearer ${accessToken}`;
    }

    return config;
  },

  (error) => Promise.reject(error),
);

apiClient.interceptors.response.use(
  (response) => response,

  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(
        "intellibot_access_token",
      );
    }

    return Promise.reject(error);
  },
);

export default apiClient;