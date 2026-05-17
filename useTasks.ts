// src/hooks/useTasks.ts
import { useState, useCallback } from "react";
import { Task, CreateTaskPayload, UpdateTaskPayload } from "../types";
import {
  getAllTasksApi,
  createTaskApi,
  updateTaskApi,
  deleteTaskApi,
} from "../api/taskApi";

interface FilterParams {
  status?: string;
  priority?: string;
  search?: string;
}

const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTasks = useCallback(async (filters: FilterParams = {}) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllTasksApi(filters);
      setTasks(data);
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to fetch tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = async (data: CreateTaskPayload) => {
    try {
      const newTask = await createTaskApi(data);
      setTasks((prev) => [newTask, ...prev]);
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to create task");
      return false;
    }
  };

  const updateTask = async (id: number, data: UpdateTaskPayload) => {
    try {
      const updated = await updateTaskApi(id, data);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to update task");
      return false;
    }
  };

  const deleteTask = async (id: number) => {
    try {
      await deleteTaskApi(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      return true;
    } catch (err: any) {
      setError(err.response?.data?.message || "Failed to delete task");
      return false;
    }
  };

  return { tasks, loading, error, fetchTasks, createTask, updateTask, deleteTask };
};

export default useTasks;