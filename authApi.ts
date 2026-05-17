// src/api/authApi.ts
import axiosClient from "./axiosClient";
import { User } from "../types";

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface LoginPayload {
  email: string;
  password: string;
}

export const registerApi = async (data: RegisterPayload): Promise<User> => {
  const res = await axiosClient.post("/auth/register", data);
  return res.data;
};

export const loginApi = async (data: LoginPayload): Promise<User> => {
  const res = await axiosClient.post("/auth/login", data);
  return res.data;
};