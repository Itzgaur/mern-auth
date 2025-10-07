import httpClient from "@/config/httpclient";

interface loginData {
  email: string;
  password: string;
}
export const loginUser = async (data: loginData) =>
  httpClient.post("/auth/login", data);

interface registerUserType extends loginData {
  confirmPassword: string;
}

export const registerUser = async (
  data: registerUserType
) => httpClient.post("/auth/register", data);

export const verifyEmail = async (
  verificationCode: string
) =>
  httpClient.get(`/auth/email/verify/${verificationCode}`);

export const forgotPassword = async (email: string) =>
  httpClient.post("/auth/password/forgot", { email });

type resetPasswordDataType = {
  password: string;
  verificationCode: string;
};
export const resetPassword = async (
  data: resetPasswordDataType
) => httpClient.post("/auth/password/reset", data);

export const getCurrentUser = async () =>
  httpClient.get("/user");

export const logout = async () =>
  httpClient.get("/auth/logout");

export const getSessions = async () =>
  httpClient.get("/sessions");
