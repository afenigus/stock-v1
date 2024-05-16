import axios from "axios";
import { message } from "antd";

const handleErrorResponse = (errorMessage) => {
  message.error(errorMessage);
}
const api = axios.create({
  baseURL: "http://192.168.1.20:8000/",
})

api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (err) {
    handleErrorResponse(err.response?.data?.message || err.message);

    return Promise.reject(err);
  }
)

export default api;
