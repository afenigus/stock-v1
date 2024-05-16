export const saveData = (data) => {
  localStorage.setItem("token", data.token);
  localStorage.setItem("username", data.user.userName);
  localStorage.setItem("userID", data.user.id);
  localStorage.setItem("role", data.user.role);
};

export const clearToken = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("username");
  localStorage.removeItem("userID");
  localStorage.removeItem("persist:root");
  localStorage.removeItem("role");
};
