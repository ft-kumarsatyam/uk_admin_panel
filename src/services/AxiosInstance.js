import axios from "axios";
import { store } from "../store/store";

const axiosInstance = axios.create({
  baseURL: process.env.REACT_APP_BASE_URL,
});

axiosInstance.interceptors.request.use((config) => {
  const state = store.getState();
  const token = localStorage.getItem("access_token_admin") || state.auth.auth.idToken;
  config.params = config.params || {};
  config.params["auth"] = token;
  return config;
});

export default axiosInstance;
