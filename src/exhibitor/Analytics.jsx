import React, { useState } from "react";
import { 
  BarChart3, 
  Users, 
  Eye, 
  CalendarCheck, 
  Download, 
  TrendingUp,
  Sparkles,
  Activity
} from "lucide-react";
import "./Analytics.css";

export default function Analytics() {
  const [activeTab, setActiveTab] = useState("BoothVisitors");

  const renderContentByTab = () => {
    switch (activeTab) {
      case "BoothVisitors":
        return (
          <div className="analytics-content-card">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold text-cyan-400 tracking-wider uppercase">Live Telemetry</span>
              </div>
              <h3 className="content-inner-title">Booth Visitors Traffic Analytics</h3>
              <p className="content-inner-desc">Hourly and daily unique visitor footfall tracking for Booth #104 (Hall A).</p>
            </div>

            <div className="metrics-grid">
              <div className="metric-card-box">
                <span className="label">Total Unique Visitors</span>
                <h3>1,428</h3>
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-1 rounded-lg w-fit">
                  <TrendingUp className="w-3.5 h-3.5" /> +18% from yesterday
                </div>
              </div>
              <div className="metric-card-box">
                <span className="label">Peak Traffic Hour</span>
                <h3>02:00 PM</h3>
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold bg-cyan-950/40 border border-cyan-500/30 px-2.5 py-1 rounded-lg w-fit">
                  <Activity className="w-3.5 h-3.5 animate-pulse" /> Hall A Maximum Density
                </div>
              </div>
            </div>

            {/* Premium Interactive Bar Graph */}
            <div className="analytics-chart-mock">
              <div className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: "40%" }} title="10 AM: 420 visitors"></div>
                <span className="chart-label">10 AM</span>
              </div>
              <div className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: "65%" }} title="11 AM: 680 visitors"></div>
                <span className="chart-label">11 AM</span>
              </div>
              <div className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: "85%" }} title="12 PM: 910 visitors"></div>
                <span className="chart-label">12 PM</span>
              </div>
              <div className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: "50%" }} title="1 PM: 530 visitors"></div>
                <span className="chart-label">1 PM</span>
              </div>
              <div className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: "100%" }} title="2 PM (Peak): 1,428 visitors"></div>
                <span className="chart-label text-cyan-400 font-bold">2 PM</span>
              </div>
              <div className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: "75%" }} title="3 PM: 810 visitors"></div>
                <span className="chart-label">3 PM</span>
              </div>
              <div className="chart-bar-wrapper">
                <div className="chart-bar" style={{ height: "60%" }} title="4 PM: 640 visitors"></div>
                <span className="chart-label">4 PM</span>
              </div>
            </div>
          </div>
        );

      case "ProductViews":
        return (
          <div className="analytics-content-card">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-bold text-amber-400 tracking-wider uppercase">Catalog Intelligence</span>
              </div>
              <h3 className="content-inner-title">Product Interaction & View Counts</h3>
              <p className="content-inner-desc">Comprehensive breakdown of merchandise and hardware items capturing visitor interest.</p>
            </div>

            <div className="metrics-grid">
              <div className="metric-card-box">
                <span className="label">Smart Exhibition Kiosk</span>
                <h3>840 Views</h3>
                <span className="text-cyan-400 text-xs font-medium">Most Popular Hardware Model</span>
              </div>
              <div className="metric-card-box">
                <span className="label">Lead Gen Scanner App</span>
                <h3>612 Views</h3>
                <span className="text-emerald-400 text-xs font-medium">Highest Software Engagement</span>
              </div>
              <div className="metric-card-box">
                <span className="label">Holographic Display Stand</span>
                <h3>450 Views</h3>
                <span className="text-amber-400 text-xs font-medium">Trending Interactive Unit</span>
              </div>
            </div>
          </div>
        );

      case "Appointments":
        return (
          <div className="analytics-content-card">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">Schedule Management</span>
              </div>
              <h3 className="content-inner-title">Scheduled Appointments & Meetings</h3>
              <p className="content-inner-desc">Real-time overview of client consultations booked with booth staff.</p>
            </div>

            <div className="metrics-grid">
              <div className="metric-card-box">
                <span className="label">Total Booked Meetings</span>
                <h3>34</h3>
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold bg-emerald-950/40 border border-emerald-500/30 px-2.5 py-1 rounded-lg w-fit">
                  28 Completed • 6 Pending
                </div>
              </div>
              <div className="metric-card-box">
                <span className="label">Cancellation Rate</span>
                <h3>2.9%</h3>
                <div className="flex items-center gap-1.5 text-cyan-400 text-xs font-semibold bg-cyan-950/40 border border-cyan-500/30 px-2.5 py-1 rounded-lg w-fit">
                  Highly Stable Schedule
                </div>
              </div>
            </div>
          </div>
        );

      case "Downloads":
        return (
          <div className="analytics-content-card">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-indigo-400" />
                <span className="text-xs font-bold text-indigo-400 tracking-wider uppercase">Digital Assets</span>
              </div>
              <h3 className="content-inner-title">Brochure & Catalog Downloads</h3>
              <p className="content-inner-desc">Track documentation performance and visitor PDF downloads across all terminals.</p>
            </div>

            <div className="metrics-grid">
              <div className="metric-card-box">
                <span className="label">Product Catalog 2026.pdf</span>
                <h3>512 DLs</h3>
                <span className="text-cyan-400 text-xs font-medium">Standard PDF Document</span>
              </div>
              <div className="metric-card-box">
                <span className="label">Technical Spec Sheet</span>
                <h3>320 DLs</h3>
                <span className="text-emerald-400 text-xs font-medium">Engineering Blueprint</span>
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div className="analytics-content-card text-center py-12 text-slate-400">
            Select an analytics metric from the navigation pipeline.
          </div>
        );
    }
  };

  return (
    <div className="analytics-container">
      
      {/* Top Header */}
      <div className="analytics-header">
        <div>
          <h2>Exhibition Performance Analytics</h2>
          <p>Real-time insights on visitor footfall, product engagement, and document downloads.</p>
        </div>
        <div className="text-xs text-cyan-400 bg-cyan-950/60 border border-cyan-500/40 px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-cyan-950/50">
          <BarChart3 className="w-4 h-4 text-cyan-400 animate-pulse" /> Live Telemetry Synced
        </div>
      </div>

      {/* Main Layout */}
      <div className="analytics-layout">
        
        {/* Left Tree Sidebar */}
        <div className="analytics-sidebar">
          <h3>Analytics Pipeline</h3>
          
          <div className="tree-node-list">
            <button 
              onClick={() => setActiveTab("BoothVisitors")}
              className={`tree-node-btn ${activeTab === "BoothVisitors" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Users className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Booth Visitors</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("ProductViews")}
              className={`tree-node-btn ${activeTab === "ProductViews" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Eye className="w-4 h-4 text-amber-400" />
                <span className="node-title">Product Views</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("Appointments")}
              className={`tree-node-btn ${activeTab === "Appointments" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <CalendarCheck className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Appointments</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("Downloads")}
              className={`tree-node-btn ${activeTab === "Downloads" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Download className="w-4 h-4 text-indigo-400" />
                <span className="node-title">Downloads</span>
              </div>
            </button>
          </div>
        </div>

        {/* Right Content Area */}
        <div>
          {renderContentByTab()}
        </div>

      </div>
    </div>
  );
}