import axios from "axios";

const instance = axios.create({
  baseURL: process.env.REACT_APP_SERVER_URL || "http://localhost:8888/api/v1",
});
instance.interceptors.request.use(
  function (config) {
    // Không cần gửi token nữa
    config.headers = {
      "Content-Type": "application/json",
    };
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);
// Add a response interceptor
instance.interceptors.response.use(
  function (response) {
    // refresh token
    return response;
  },
  function (error) {
    return Promise.reject(error);
  }
);
export default instance;
