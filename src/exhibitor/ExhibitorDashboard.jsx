import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  Clock, 
  Grid, 
  Store, 
  Users, 
  BarChart2, 
  CalendarCheck, 
  MessageSquare, 
  User, 
  Settings, 
  LogOut,
  Construction
} from "lucide-react";
import ExhibitorHome from "./ExhibitorHome";
import ApplyExpo from "./ApplyExpo";
import MyApplications from "./MyApplications";
import BoothBooking from "./BoothBooking";
import MyBooth from "./MyBooth";
import VisitorLeads from "./VisitorLeads";
import Analytics from "./Analytics";
import Appointments from "./Appointments";
import ChatModule from "./ChatModule";  
import ProfileModule from "./ProfileModule";  
import SettingsModule from "./SettingsModule";  


  






import "./ExhibitorDashboard.css";

// Coming Soon Placeholder Component for unimplemented tabs
function ComingSoon({ title }) {
  return (
    <div className="welcome-box">
      <div className="p-4 rounded-2xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 mb-4 inline-block animate-pulse">
        <Construction className="w-10 h-10" />
      </div>
      <h1>{title}</h1>
      <p>
        This module is currently under development and will be available soon. Stay tuned!
      </p>
    </div>
  );
}

export default function ExhibitorDashboard() {
  const [activeTab, setActiveTab] = useState("home");
  const navigate = useNavigate();

  const navItems = [
    { id: "home", label: "Dashboard", icon: LayoutDashboard },
    { id: "apply-expo", label: "Apply Expo", icon: FileText },
    { id: "my-applications", label: "Applications", icon: Clock },
    { id: "booth-booking", label: "Booth Booking", icon: Grid },
    { id: "my-booth", label: "My Booth", icon: Store },
    { id: "visitor-leads", label: "Leads", icon: Users },
    { id: "analytics", label: "Analytics", icon: BarChart2 },
    { id: "appointments", label: "Appointments", icon: CalendarCheck },
    { id: "chat", label: "Chat", icon: MessageSquare },
    { id: "profile", label: "Profile", icon: User },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  // Map active tab to respective component or Coming Soon screen
  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <ExhibitorHome />;
     case "apply-expo":
  return <ApplyExpo />;
      case "my-applications":
        return <MyApplications />;
      case "booth-booking":
        return <BoothBooking />;
      case "my-booth":
        return <MyBooth />;
      case "visitor-leads":
        return <VisitorLeads/>;
      case "analytics":
        return <Analytics />;
      case "appointments":
        return <Appointments />;
      case "chat":
        return <ChatModule />;
      case "profile":
        return <ProfileModule />;
      case "settings":
        return <SettingsModule />;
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
        <div className="dock-content overflow-x-auto custom-scroll">
          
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
            onClick={() => navigate("/")}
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