import React, { useState } from "react";
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  CheckSquare, 
  Building2, 
  Calendar,
  FolderTree
} from "lucide-react";
import "./MyApplications.css";

export default function MyApplications() {
  const [selectedStatus, setSelectedStatus] = useState("All");

  const [applications] = useState([
    {
      id: "EXP-2026-001",
      eventName: "Global Tech Summit 2026",
      date: "Oct 12 - 14, 2026",
      companyName: "Nexus Tech Solutions",
      booth: "Standard (Hall A)",
      status: "Pending",
      submittedDate: "June 25, 2026"
    },
    {
      id: "EXP-2026-002",
      eventName: "Pakistan IT & Telecom Expo",
      date: "Nov 20 - 22, 2026",
      companyName: "Nexus Tech Solutions",
      booth: "Premium (Hall B)",
      status: "Approved",
      submittedDate: "June 18, 2026"
    },
    {
      id: "EXP-2026-003",
      eventName: "Future Commerce & Fintech",
      date: "Dec 05 - 07, 2026",
      companyName: "Nexus Tech Solutions",
      booth: "Corner Booth",
      status: "Rejected",
      submittedDate: "June 10, 2026"
    },
    {
      id: "EXP-2026-004",
      eventName: "Digital Innovation Expo",
      date: "Jan 15 - 17, 2026",
      companyName: "Nexus Tech Solutions",
      booth: "Standard (Hall C)",
      status: "Completed",
      submittedDate: "Jan 02, 2026"
    },
  ]);

  // Status Badge Component
  const getStatusBadge = (status) => {
    switch (status) {
      case "Pending":
        return (
          <span className="status-badge pending">
            <Clock className="w-3.5 h-3.5" /> Pending
          </span>
        );
      case "Approved":
        return (
          <span className="status-badge approved">
            <CheckCircle2 className="w-3.5 h-3.5" /> Approved
          </span>
        );
      case "Rejected":
        return (
          <span className="status-badge rejected">
            <XCircle className="w-3.5 h-3.5" /> Rejected
          </span>
        );
      case "Completed":
        return (
          <span className="status-badge completed">
            <CheckSquare className="w-3.5 h-3.5" /> Completed
          </span>
        );
      default:
        return null;
    }
  };

  // Helper function to render list of cards
  const renderList = (items, categoryName) => {
    if (items.length === 0) {
      return (
        <div className="empty-state-card">
          <div className="w-12 h-12 bg-slate-800 text-slate-400 border border-white/10 rounded-2xl flex items-center justify-center mx-auto">
            <FileText className="w-6 h-6" />
          </div>
          <h4>No applications found</h4>
          <p>Is category ({categoryName}) mein koi application record nahi mila.</p>
        </div>
      );
    }

    return (
      <div className="apps-content-area">
        {items.map((app) => (
          <div key={app.id} className="application-card">
            <div>
              <div className="app-meta-header">
                <span className="app-id-tag">{app.id}</span>
                <span className="app-submitted-time">Submitted: {app.submittedDate}</span>
              </div>

              <h3 className="app-title">{app.eventName}</h3>

              <div className="app-details-row">
                <span className="app-detail-item">
                  <Building2 className="w-3.5 h-3.5" /> {app.companyName}
                </span>
                <span className="app-detail-item">
                  <Calendar className="w-3.5 h-3.5" /> {app.date}
                </span>
                <span className="text-slate-400">
                  Booth: <strong className="text-white">{app.booth}</strong>
                </span>
              </div>
            </div>

            <div>
              {getStatusBadge(app.status)}
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Switch Case Logic
  const renderContentByStatus = () => {
    switch (selectedStatus) {
      case "All":
        return renderList(applications, "All Applications");

      case "Pending":
        return renderList(applications.filter(app => app.status === "Pending"), "Pending");

      case "Approved":
        return renderList(applications.filter(app => app.status === "Approved"), "Approved");

      case "Rejected":
        return renderList(applications.filter(app => app.status === "Rejected"), "Rejected");

      case "Completed":
        return renderList(applications.filter(app => app.status === "Completed"), "Completed");

      default:
        return (
          <div className="empty-state-card">
            <p>Select a category from the tree.</p>
          </div>
        );
    }
  };

  return (
    <div className="apps-container">
      
      {/* Top Header Matching Chat Header */}
      <div className="apps-header">
        <div>
          <h2>My Applications</h2>
          <p>Track, view and filter all your expo stall application statuses.</p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="apps-layout">
        
        {/* Left Tree Sidebar */}
        <div className="apps-sidebar">
          <h3>Tree Navigation</h3>
          
          <div className="tree-node-list">
            <button 
              onClick={() => setSelectedStatus("All")}
              className={`tree-node-btn ${selectedStatus === "All" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <FolderTree className="w-4 h-4 text-cyan-400" />
                <span className="node-title">All Applications</span>
              </div>
              <span className="tree-badge">{applications.length}</span>
            </button>

            <button 
              onClick={() => setSelectedStatus("Pending")}
              className={`tree-node-btn ${selectedStatus === "Pending" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" />
                <span className="node-title">Pending</span>
              </div>
              <span className="tree-badge">{applications.filter(a => a.status === "Pending").length}</span>
            </button>

            <button 
              onClick={() => setSelectedStatus("Approved")}
              className={`tree-node-btn ${selectedStatus === "Approved" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Approved</span>
              </div>
              <span className="tree-badge">{applications.filter(a => a.status === "Approved").length}</span>
            </button>

            <button 
              onClick={() => setSelectedStatus("Rejected")}
              className={`tree-node-btn ${selectedStatus === "Rejected" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <XCircle className="w-4 h-4 text-rose-400" />
                <span className="node-title">Rejected</span>
              </div>
              <span className="tree-badge">{applications.filter(a => a.status === "Rejected").length}</span>
            </button>

            <button 
              onClick={() => setSelectedStatus("Completed")}
              className={`tree-node-btn ${selectedStatus === "Completed" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Completed</span>
              </div>
              <span className="tree-badge">{applications.filter(a => a.status === "Completed").length}</span>
            </button>
          </div>
        </div>

        {/* Right Switch-Case Area */}
        <div>
          {renderContentByStatus()}
        </div>

      </div>
    </div>
  );
}