import axios from "axios";

// Base URL untuk API backend
const API = axios.create({
  baseURL: "http://localhost:5000/api"
});

// Tambahkan token ke header Authorization
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export default API;
