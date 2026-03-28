import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL?.trim()
  || "https://provider-commerce-backend-production.up.railway.app";

const api = axios.create({
  baseURL: API_BASE_URL,
});

export default api;
export { API_BASE_URL };
