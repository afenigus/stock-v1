import { saveData, clearToken } from "./tokenService";
import api from "../utils/api";
export const login = async (phone, password) => {
  try {
    const response = await api.post("users/login", { phone, password });
    console.log(response.data, "response");
    saveData(response.data);
    return response.data.token;
  } catch (error) {
    throw error;
  }
};
export const register = async (
  userName,
  email,
  password,
  phoneNumber,
  role
) => {
  // Perform the API call to register the user
  try {
    // Make the API request and handle the response
    const response = await api.post("users/signup", {
      userName,
      email,
      password,
      phoneNumber,
      role: "user",
    });

    // Check if the registration was successful

    console.log("registration returned data", response);
    // saveData(response.data);
    return response.data;
  } catch (error) {
    throw new Error("Registration failed");
  }
};
