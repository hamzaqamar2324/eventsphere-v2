import React, { useState, useEffect } from "react";
import { Calendar, Store, Users, MessageSquare, ShieldCheck, MapPin, Clock } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import "./ExhibitorHome.css";

export default function ExhibitorHome() {
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({
    company: "",
    boothSize: "N/A",
    status: "pending",
    visitorCount: "0", 
    unreadMessagesCount: "0",
    upcomingExpo: "Global Tech Summit 2026",
    expoDate: "Oct 12 - 14, 2026",
    location: "Expo Center Karachi, Hall A"
  });

  const [recentMessages, setRecentMessages] = useState([]);

  // Fetch logged-in exhibitor details dynamically from backend database
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const exhibitorId = localStorage.getItem("exhibitorId") || localStorage.getItem("userId");
      const loggedInEmail = localStorage.getItem("exhibitorEmail") || localStorage.getItem("userEmail");

      const response = await axios.get('http://localhost:5000/api/exhibitors');
      const allExhibitors = response.data;

      let current = null;
      if (exhibitorId) {
        current = allExhibitors.find(e => e._id === exhibitorId || e.id === exhibitorId);
      } 
      if (!current && loggedInEmail) {
        current = allExhibitors.find(e => e.email?.toLowerCase() === loggedInEmail?.toLowerCase());
      }

      if (!current && allExhibitors.length > 0) {
        current = allExhibitors[0];
      }

      if (current) {
        setDashboardData(prev => ({
          ...prev,
          company: current.company || current.fullName || "Exhibitor Partner",
          boothSize: current.boothSize ? `${current.boothSize}m` : "N/A",
          status: current.status || "pending",
        }));
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      toast.error("Failed to load dynamic dashboard data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const stats = [
    { title: "Upcoming Expo", value: dashboardData.upcomingExpo, sub: dashboardData.expoDate, icon: Calendar, color: "text-cyan-400", bg: "bg-cyan-500/10" },
    { title: "Booth Status", value: `${dashboardData.status.toUpperCase()} (Hall A)`, sub: `Booth Size: ${dashboardData.boothSize}`, icon: Store, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { title: "Visitor Count", value: dashboardData.visitorCount, sub: "Live tracking active", icon: Users, color: "text-amber-400", bg: "bg-amber-500/10" },
    { title: "Messages", value: `${dashboardData.unreadMessagesCount} Unread`, sub: "Active inquiries", icon: MessageSquare, color: "text-purple-400", bg: "bg-purple-500/10" },
  ];

  if (loading) {
    return (
      <div className="exhibitor-home-root flex items-center justify-center min-h-[400px]">
        <p className="text-cyan-400 font-semibold animate-pulse">Loading dashboard metrics...</p>
      </div>
    );
  }

  return (
    <div className="exhibitor-home-root">
      
      {/* Welcome Banner */}
      <div className="exhibitor-card welcome-banner">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold mb-1.5 uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4" /> Verified Exhibitor Partner ({dashboardData.company})
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Exhibitor Dashboard</h1>
        <p className="text-slate-400 text-sm mt-1">Real-time overview of your upcoming expo, booth status, visitors, and messages.</p>
      </div>

      {/* 4 Main Stats Grid */}
      <div className="stats-grid">
        {stats.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="stat-card-item">
              <div className="flex justify-between items-start mb-3">
                <span className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{item.title}</span>
                <div className={`p-2.5 rounded-xl ${item.bg} ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{item.value}</h3>
                <p className="text-slate-400 text-xs">{item.sub}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Detailed Section: Expo Details & Messages */}
      <div className="content-grid">
        
        {/* Upcoming Expo Details Box */}
        <div className="exhibitor-card expo-details-card">
          <div className="flex justify-between items-center mb-5 border-b border-white/10 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-cyan-400" /> Upcoming Expo Details
            </h3>
            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs px-3 py-1 rounded-full font-semibold capitalize">
              {dashboardData.status}
            </span>
          </div>

          <div className="space-y-4">
            <div className="spotlight-box flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div>
                <h4 className="font-semibold text-white text-base">{dashboardData.upcomingExpo}</h4>
                <p className="text-slate-400 text-xs flex items-center gap-1.5 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" /> {dashboardData.location}
                </p>
              </div>
              <div className="sm:text-right">
                <span className="text-xs text-slate-400 block">Event Date</span>
                <span className="text-cyan-400 font-semibold text-sm">Oct 12, 2026</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="spotlight-box text-center">
                <span className="text-slate-400 text-xs block mb-1">Booth Status</span>
                <span className="text-emerald-400 font-bold text-sm capitalize">{dashboardData.status}</span>
              </div>
              <div className="spotlight-box text-center">
                <span className="text-slate-400 text-xs block mb-1">Visitor Count</span>
                <span className="text-amber-400 font-bold text-sm">{dashboardData.visitorCount} Checked-in</span>
              </div>
              <div className="spotlight-box text-center">
                <span className="text-slate-400 text-xs block mb-1">Messages</span>
                <span className="text-purple-400 font-bold text-sm">{dashboardData.unreadMessagesCount} Unread</span>
              </div>
            </div>
          </div>
        </div>

        {/* Messages List Box */}
        <div className="exhibitor-card messages-card">
          <div className="flex justify-between items-center mb-4 border-b border-white/10 pb-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-purple-400" /> Messages
            </h3>
            <span className="text-xs text-cyan-400 cursor-pointer hover:underline font-medium">View All</span>
          </div>

          <div className="space-y-3">
            {recentMessages.length > 0 ? (
              recentMessages.map((msg, idx) => (
                <div key={idx} className="message-item-card">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-white text-xs">{msg.name}</span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {msg.time}</span>
                  </div>
                  <span className="text-[11px] text-cyan-400 font-medium block mb-1">{msg.company}</span>
                  <p className="text-slate-300 text-xs line-clamp-2">{msg.msg}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-400 text-xs text-center py-6">No new messages yet.</p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}