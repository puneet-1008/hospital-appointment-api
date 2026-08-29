import axios from "axios";

// Create an axios instance with base URL pointing to your backend API
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json"
  }
});

export default apiClient;
