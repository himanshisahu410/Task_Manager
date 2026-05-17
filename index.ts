// src/types/index.ts

export interface User {
  name: string;
  email: string;
  role: string;
  token: string;
}

export interface Task {
  id: number;
  title: string;
  description: string;
  dueDate: string | null;
  priority: "Low" | "Medium" | "High";
  status: "Pending" | "InProgress" | "Completed";
  createdAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description: string;
  dueDate: string | null;
  priority: string;
  status: string;
}

export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  dueDate?: string | null;
  priority?: string;
  status?: string;
}