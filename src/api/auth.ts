import API from "./api";

export const signin = async (payload) => {
  return await API.post("auth/login", payload);
};
