import React, { useState } from "react";
import { 
  LayoutDashboard, 
  CalendarDays, 
  BookOpenCheck, 
  Building2, 
  Map, 
  CalendarClock, 
  MessageSquare, 
  Bell, 
  User, 
  LogOut 
} from "lucide-react";

// Components Import
import DashboardHome from "./DashboardHome";
import MyEvents from "./MyEvents"; // Added MyEvents component
import Sessions from "./Sessions";
import CompanyDirectory from "./CompanyDirectory";
import FloorMap from "./FloorMap";
import Appointments from "./Appointments";
import Chat from "./Chat";
import Notifications from "./Notifications";
import Profile from "./Profile";
import './AttendeeDashboard.css';

export default function AttendeeDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "MyEvents", label: "My Events", icon: CalendarDays },
    { id: "sessions", label: "Sessions", icon: BookOpenCheck },
    { id: "exhibitors", label: "Exhibitors", icon: Building2 },
    { id: "floor-map", label: "Floor Map", icon: Map },
    { id: "appointments", label: "Appointments", icon: CalendarClock },
    { id: "chat", label: "Chat", icon: MessageSquare },
    { id: "notifications", label: "Alerts", icon: Bell },
    { id: "profile", label: "Profile", icon: User },
  ];

  // Render active section view dynamically
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardHome />;
      case "my-events":
        return <MyEvents />; // Integrated MyEvents here
    case "sessions":
  return <Sessions />;
     case "exhibitors":
        return <CompanyDirectory />;
     case "floor-map": // Yahan hyphen lagana hai
        return <FloorMap />;
     case "appointments":
  return <Appointments />;
     case "chat":
  return <Chat />;
     case "notifications":
  return <Notifications />;
     case "profile":
  return <Profile />;
      default:
        return <div className="welcome-box"><h1>Loading...</h1></div>;
    }
  };

  return (
    <div className="dashboard-root">
      
      {/* Background Glow Effects */}
      <div className="glow-bg-1" />
      <div className="glow-bg-2" />

      {/* Main Dynamic View Area */}
      <main className="dashboard-main">
        <div className="dashboard-container-inner">
          {renderContent()}
        </div>
      </main>

      {/* Futuristic Floating Glass Dock (Bottom Navigation) */}
      <div className="dock-wrapper">
        <div className="dock-content">
          
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`dock-btn ${isActive ? "active" : ""}`}
                title={item.label}
              >
                <Icon className="dock-icon" />
                {isActive && (
                  <span className="dock-label">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}

          <div className="dock-divider" />

          {/* Logout Button */}
          <button
            onClick={() => window.location.href = '/SignInPage'}
            className="logout-btn"
            title="Logout"
          >
            <LogOut style={{ width: '20px', height: '20px' }} />
          </button>

        </div>
      </div>

    </div>
  );
}