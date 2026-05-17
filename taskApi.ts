// src/api/taskApi.ts
import axiosClient from "./axiosClient";
import { Task, CreateTaskPayload, UpdateTaskPayload } from "../types";

interface FilterParams {
  status?: string;
  priority?: string;
  search?: string;
}

export const getAllTasksApi = async (filters: FilterParams = {}): Promise<Task[]> => {
  const res = await axiosClient.get("/tasks", { params: filters });
  return res.data;
};

export const createTaskApi = async (data: CreateTaskPayload): Promise<Task> => {
  const res = await axiosClient.post("/tasks", data);
  return res.data;
};

export const updateTaskApi = async (id: number, data: UpdateTaskPayload): Promise<Task> => {
  const res = await axiosClient.put(`/tasks/${id}`, data);
  return res.data;
};

export const deleteTaskApi = async (id: number): Promise<void> => {
  await axiosClient.delete(`/tasks/${id}`);
};