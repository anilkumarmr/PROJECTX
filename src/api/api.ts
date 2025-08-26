import axios from "axios";

// Create an axios instance
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL, // Replace with your API URL
  timeout: 10000, // Set timeout limit
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor (for adding authorization token, logging, etc.)
api.interceptors.request.use(
  (config) => {
    // You can add custom headers here
    const token = localStorage.getItem("authToken"); // Example: retrieve token
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor (for error handling, logging, etc.)
api.interceptors.response.use(
  (response) => {
    // Success handling
    return response;
  },
  (error) => {
    // Handle errors globally here
    if (error.response) {
      // Server-side error
      if (error.response.status === 401) {
        // Unauthorized error (token expired, etc.)
        console.error("Unauthorized, redirecting to login...");
        // Optionally, redirect to login page or handle token refresh
      } else if (error.response.status === 500) {
        // Server error
        console.error("Server error, please try again later.");
      }
    } else if (error.request) {
      // No response was received
      console.error("Network error, please check your connection.");
    } else {
      // Something else caused the error
      console.error("Error:", error.message);
    }

    return Promise.reject(error);
  }
);

export default api;
