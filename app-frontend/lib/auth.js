import Cookies from "js-cookie";

export const login = (token) => {
  Cookies.set("token", token, { expires: 1 });
};

export const logout = () => {
  Cookies.remove("token");
};

export const getToken = () => {
  return Cookies.get("token");
};
