// src/components/layout/Sidebar.tsx
import {
  LayoutDashboard, Clock, Loader2,
  CheckCircle2, LogOut, ChevronRight
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import "./Sidebar.css";

interface SidebarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
}

const navItems = [
  { label: "All Tasks",   value: "all",        icon: LayoutDashboard },
  { label: "Pending",     value: "Pending",     icon: Clock           },
  { label: "In Progress", value: "InProgress",  icon: Loader2         },
  { label: "Completed",   value: "Completed",   icon: CheckCircle2    },
];

const Sidebar = ({ activeFilter, onFilterChange }: SidebarProps) => {
  const { user, logout } = useAuth();

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="logo-icon">TM</div>
        <span className="logo-text">TaskManager</span>
      </div>

      {/* User info */}
      <div className="sidebar-user">
        <div className="user-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <p className="user-name">{user?.name}</p>
          <p className="user-email">{user?.email}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        <p className="nav-label">Views</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeFilter === item.value;
          return (
            <button
              key={item.value}
              className={`nav-item ${isActive ? "active" : ""}`}
              onClick={() => onFilterChange(item.value)}
            >
              <div className="nav-item-left">
                <Icon size={16} className="nav-icon" />
                <span>{item.label}</span>
              </div>
              {isActive && <ChevronRight size={14} className="nav-chevron" />}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <button className="sidebar-logout" onClick={logout}>
        <LogOut size={15} />
        <span>Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;