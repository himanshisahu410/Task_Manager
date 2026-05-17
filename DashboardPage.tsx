// src/pages/DashboardPage.tsx
import { useState, useEffect } from "react";
import { Task, CreateTaskPayload } from "../types";
import useTasks from "../hooks/useTasks";
import Sidebar from "../components/layout/Sidebar";
import TaskList from "../components/tasks/TaskList";
import TaskModal from "../components/tasks/TaskModal";
import FilterBar from "../components/tasks/FilterBar";
import ConfirmDialog from "../components/common/ConfirmDialog";
import "./Dashboard.css";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const DashboardPage = () => {
  const { tasks, loading, fetchTasks, createTask, updateTask, deleteTask } = useTasks();
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [priority, setPriority] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [confirmId, setConfirmId] = useState<number | null>(null);

  useEffect(() => {
    const delay = setTimeout(() => {
      const filters: any = {};
      if (statusFilter !== "all") filters.status = statusFilter;
      if (priority) filters.priority = priority;
      if (search) filters.search = search;
      fetchTasks(filters);
    }, 300);
    return () => clearTimeout(delay);
  }, [statusFilter, priority, search, fetchTasks]);

  const handleSubmit = async (data: CreateTaskPayload) => {
    if (editingTask) await updateTask(editingTask.id, data);
    else await createTask(data);
    setIsModalOpen(false);
    setEditingTask(null);
  };

  const handleEdit = (task: Task) => { setEditingTask(task); setIsModalOpen(true); };
  const handleStatusChange = async (id: number, status: string) => { await updateTask(id, { status }); };
  const handleDeleteConfirm = async () => {
    if (confirmId !== null) { await deleteTask(confirmId); setConfirmId(null); }
  };

  const completedCount  = tasks.filter(t => t.status === "Completed").length;
  const pendingCount    = tasks.filter(t => t.status === "Pending").length;
  const inProgressCount = tasks.filter(t => t.status === "InProgress").length;
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0;
  const strokeOffset    = CIRCUMFERENCE - (progressPercent / 100) * CIRCUMFERENCE;

  return (
    <div className="dashboard">
      <Sidebar activeFilter={statusFilter} onFilterChange={setStatusFilter} />

      <main className="dashboard-main">
        {/* Header */}
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">My Tasks</h1>
            <p className="dashboard-subtitle">
              {tasks.length} tasks · {completedCount} completed
            </p>
          </div>

          {/* Circular progress ring */}
          {tasks.length > 0 && (
            <div className="progress-ring-wrapper">
              <div className="progress-ring-container">
                <svg className="progress-ring-svg" viewBox="0 0 56 56">
                  <circle className="progress-ring-bg" cx="28" cy="28" r={RADIUS} />
                 <circle
  className="progress-ring-fill"
  cx="28" cy="28" r={RADIUS}
  ref={(el) => {
    if (el) {
      el.style.setProperty("--dash-array", `${CIRCUMFERENCE}`);
      el.style.setProperty("--dash-offset", `${strokeOffset}`);
    }
  }}
/>
                </svg>
                <div className="progress-ring-text">{progressPercent}%</div>
              </div>
              <div className="progress-ring-info">
                <span className="progress-ring-label">{progressPercent}% done</span>
                <span className="progress-ring-sub">{completedCount} of {tasks.length} tasks</span>
              </div>
            </div>
          )}
        </div>

        {/* Stats row */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-num">{tasks.length}</div>
            <div className="stat-label">Total</div>
          </div>
          <div className="stat-card stat-pending">
            <div className="stat-num">{pendingCount}</div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="stat-card stat-progress">
            <div className="stat-num">{inProgressCount}</div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="stat-card stat-completed">
            <div className="stat-num">{completedCount}</div>
            <div className="stat-label">Completed</div>
          </div>
        </div>

        {/* Filters */}
        <FilterBar
          search={search} priority={priority}
          onSearchChange={setSearch} onPriorityChange={setPriority}
          onAddTask={() => { setEditingTask(null); setIsModalOpen(true); }}
        />

        {/* Task list */}
        <TaskList
          tasks={tasks} loading={loading}
          onEdit={handleEdit}
          onDelete={(id) => setConfirmId(id)}
          onStatusChange={handleStatusChange}
        />
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => { setIsModalOpen(false); setEditingTask(null); }}
        onSubmit={handleSubmit}
        editingTask={editingTask}
      />

      <ConfirmDialog
        isOpen={confirmId !== null}
        message="Are you sure you want to delete this task?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setConfirmId(null)}
      />
    </div>
  );
};

export default DashboardPage;