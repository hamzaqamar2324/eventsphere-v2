import React, { useState } from "react";
import { 
  CalendarCheck, 
  Calendar, 
  Clock, 
  UserCheck, 
  CheckCircle2, 
  AlertCircle, 
  Video, 
  MapPin, 
  XCircle, 
  History, 
  ChevronRight, 
  FileText, 
  Trash2, 
  Sparkles,
  ArrowLeft
} from "lucide-react";
import "./Appointments.css";

export default function Appointments() {
  const [activeNode, setActiveNode] = useState("UpcomingAppointments");
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  
  const [appointmentsList, setAppointmentsList] = useState([
    {
      id: 1,
      clientName: "Alexander Wright",
      company: "Nexus Global Tech",
      email: "alexander@nexusglobal.com",
      phone: "+1 (555) 234-5678",
      time: "10:30 AM - 11:00 AM",
      date: "2026-07-29",
      mode: "Booth #104 (In-Person)",
      status: "Confirmed",
      representative: "Hamza Qamar",
      notes: "Interested in high-density exhibition kiosks and live hardware telemetry setup.",
      isHistory: false
    },
    {
      id: 2,
      clientName: "Sophia Martinez",
      company: "Vanguard Systems",
      email: "smartinez@vanguardsys.io",
      phone: "+1 (555) 876-5432",
      time: "01:15 PM - 01:45 PM",
      date: "2026-07-29",
      mode: "Virtual Video Call",
      status: "Pending",
      representative: "Support Team",
      notes: "Requesting API documentation walkthrough for lead generation scanner application.",
      isHistory: false
    },
    {
      id: 3,
      clientName: "Liam Henderson",
      company: "Apex Innovations",
      email: "l.henderson@apexinnovations.co",
      phone: "+1 (555) 345-6789",
      time: "03:00 PM - 03:30 PM",
      date: "2026-07-29",
      mode: "Booth #104 (In-Person)",
      status: "Confirmed",
      representative: "Hamza Qamar",
      notes: "Evaluating enterprise licensing for multi-hall deployment.",
      isHistory: false
    },
    {
      id: 4,
      clientName: "Fatima Al-Hassan",
      company: "Gulf Logistics Corp",
      email: "fatima@gulflogistics.ae",
      phone: "+971 4 555 0192",
      time: "04:30 PM - 05:00 PM",
      date: "2026-07-29",
      mode: "Virtual Video Call",
      status: "Cancelled",
      representative: "Sales Lead",
      notes: "Rescheduling requested due to flight delay.",
      isHistory: false
    },
    {
      id: 5,
      clientName: "Marcus Sterling",
      company: "Sterling Financials",
      email: "m.sterling@sterlingfin.com",
      phone: "+1 (555) 901-2345",
      time: "11:00 AM - 11:30 AM",
      date: "2026-07-20",
      mode: "Booth #104 (In-Person)",
      status: "Confirmed",
      representative: "Hamza Qamar",
      notes: "Successfully completed demonstration of holographic display unit.",
      isHistory: true
    },
    {
      id: 6,
      clientName: "Elena Rostova",
      company: "CyberMatrix Solutions",
      email: "elena@cybermatrix.ru",
      phone: "+7 495 555-0143",
      time: "02:00 PM - 02:30 PM",
      date: "2026-07-18",
      mode: "Virtual Video Call",
      status: "Confirmed",
      representative: "Support Team",
      notes: "Archived consultation. Follow-up proposal sent via email.",
      isHistory: true
    }
  ]);

  const handleStatusChange = (id, newStatus) => {
    setAppointmentsList(prev =>
      prev.map(item => item.id === id ? { ...item, status: newStatus } : item)
    );
  };

  const handleCancel = (id) => {
    setAppointmentsList(prev =>
      prev.map(item => item.id === id ? { ...item, status: "Cancelled" } : item)
    );
  };

  const handleInspectDetails = (apt) => {
    setSelectedAppointment(apt);
    setActiveNode("AppointmentDetails");
  };

  const getFilteredData = () => {
    if (activeNode === "UpcomingAppointments") {
      return appointmentsList.filter(a => !a.isHistory && a.status !== "Cancelled");
    }
    if (activeNode === "Pending") {
      return appointmentsList.filter(a => a.status === "Pending" && !a.isHistory);
    }
    if (activeNode === "Confirmed") {
      return appointmentsList.filter(a => a.status === "Confirmed" && !a.isHistory);
    }
    if (activeNode === "Cancelled") {
      return appointmentsList.filter(a => a.status === "Cancelled" && !a.isHistory);
    }
    if (activeNode === "Cancel Appointment") {
      return appointmentsList.filter(a => !a.isHistory && a.status !== "Cancelled");
    }
    if (activeNode === "AppointmentHistory") {
      return appointmentsList.filter(a => a.isHistory);
    }
    return appointmentsList;
  };

  const renderMainContent = () => {
    if (activeNode === "AppointmentDetails" && selectedAppointment) {
      return (
        <div className="appt-content-card">
          <div className="flex justify-between items-start border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">Appointment Dossier</span>
              <h3 className="text-2xl font-extrabold text-white mt-1">{selectedAppointment.clientName}</h3>
              <p className="text-sm text-slate-400">{selectedAppointment.company}</p>
            </div>
            <button 
              onClick={() => setActiveNode("UpcomingAppointments")}
              className="flex items-center gap-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-white px-3.5 py-2 rounded-xl border border-slate-700 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Back to List
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Contact Information</span>
              <p className="text-sm text-white">Email: <span className="text-cyan-400">{selectedAppointment.email}</span></p>
              <p className="text-sm text-white">Phone: <span className="text-slate-300">{selectedAppointment.phone}</span></p>
            </div>
            <div className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl flex flex-col gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase">Schedule Details</span>
              <p className="text-sm text-white">Date: <span className="text-cyan-400">{selectedAppointment.date}</span></p>
              <p className="text-sm text-white">Time: <span className="text-slate-300">{selectedAppointment.time}</span></p>
            </div>
          </div>

          <div className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl flex flex-col gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase">Consultation Notes</span>
            <p className="text-sm text-slate-300 leading-relaxed">{selectedAppointment.notes}</p>
          </div>

          <div className="flex justify-between items-center pt-2">
            <span className="text-xs text-slate-400">Assigned Representative: <strong className="text-white">{selectedAppointment.representative}</strong></span>
            {selectedAppointment.status !== "Cancelled" && !selectedAppointment.isHistory && (
              <button 
                onClick={() => {
                  handleCancel(selectedAppointment.id);
                  setActiveNode("Cancelled");
                }}
                className="text-xs font-semibold bg-rose-950/60 hover:bg-rose-900/60 text-rose-400 px-4 py-2 rounded-xl border border-rose-500/40 transition-all cursor-pointer"
              >
                Cancel This Appointment
              </button>
            )}
          </div>
        </div>
      );
    }

    const currentList = getFilteredData();

    return (
      <div className="appt-content-card">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase">
              {activeNode === "Cancel Appointment" ? "Select Appointment to Cancel" : activeNode}
            </span>
          </div>
          <h3 className="content-inner-title">
            {activeNode === "UpcomingAppointments" && "Upcoming Client Appointments"}
            {activeNode === "Pending" && "Pending Approval Queue"}
            {activeNode === "Confirmed" && "Confirmed Active Bookings"}
            {activeNode === "Cancelled" && "Cancelled Appointments Registry"}
            {activeNode === "Cancel Appointment" && "Cancellation Management Portal"}
            {activeNode === "AppointmentHistory" && "Archived Appointment Logs"}
          </h3>
          <p className="content-inner-desc">
            {activeNode === "Cancel Appointment" 
              ? "Click 'Cancel' on any active booking to terminate the session immediately."
              : "Manage client sessions, inspect verification states, and view complete history logs."}
          </p>
        </div>

        <div className="flex flex-col gap-3 mt-2">
          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Found {currentList.length} Entries
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {currentList.length === 0 ? (
              <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-10 text-center text-slate-400 text-sm">
                No appointment records found under this section.
              </div>
            ) : (
              currentList.map((apt) => {
                let badgeStyle = "bg-emerald-950/50 text-emerald-400 border-emerald-500/30";
                if (apt.status === "Pending") badgeStyle = "bg-amber-950/50 text-amber-400 border-amber-500/30";
                if (apt.status === "Cancelled") badgeStyle = "bg-rose-950/50 text-rose-400 border-rose-500/40";

                return (
                  <div 
                    key={apt.id} 
                    className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:border-cyan-500/30 transition-all"
                  >
                    <div 
                      className="flex items-start gap-3 cursor-pointer flex-1"
                      onClick={() => handleInspectDetails(apt)}
                    >
                      <div className="p-2.5 bg-cyan-950/40 border border-cyan-500/20 rounded-xl text-cyan-400 mt-0.5">
                        {apt.mode.includes("Virtual") ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                      </div>
                      <div>
                        <h4 className="text-white font-semibold text-sm flex items-center gap-2 hover:text-cyan-400 transition-colors">
                          {apt.clientName} 
                          <span className="text-xs text-slate-400 font-normal">({apt.company})</span>
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-3">
                          <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-cyan-400" /> {apt.date} | {apt.time}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1"><UserCheck className="w-3 h-3 text-emerald-400" /> {apt.representative}</span>
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between w-full md:w-auto gap-3">
                      <span className="text-xs text-slate-400 font-medium bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
                        {apt.mode}
                      </span>

                      {activeNode === "Cancel Appointment" ? (
                        <button 
                          onClick={() => handleCancel(apt.id)}
                          className="text-xs font-semibold bg-rose-950/60 hover:bg-rose-900/60 text-rose-400 px-3.5 py-1.5 rounded-lg border border-rose-500/40 transition-all cursor-pointer flex items-center gap-1.5"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Cancel Booking
                        </button>
                      ) : activeNode === "AppointmentStatus" || activeNode.match(/Pending|Confirmed|Cancelled/)? (
                        <select 
                          value={apt.status}
                          onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-lg border bg-slate-950 cursor-pointer ${badgeStyle}`}
                        >
                          <option value="Pending" className="bg-slate-900 text-amber-400">Pending</option>
                          <option value="Confirmed" className="bg-slate-900 text-emerald-400">Confirmed</option>
                          <option value="Cancelled" className="bg-slate-900 text-rose-400">Cancelled</option>
                        </select>
                      ) : (
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-semibold px-3 py-1.5 rounded-lg border ${badgeStyle}`}>
                            ● {apt.status}
                          </span>
                          <button 
                            onClick={() => handleInspectDetails(apt)}
                            className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-white transition-all cursor-pointer"
                            title="View Details"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="appt-container">
      
      <div className="appt-header">
        <div>
          <h2>Appointments Management System</h2>
          <p>Dedicated tree-structured module for managing client bookings, statuses, and logs.</p>
        </div>
        <div className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-950/50">
          <CalendarCheck className="w-4 h-4 text-emerald-400 animate-pulse" /> Live System Active
        </div>
      </div>

      <div className="appt-layout">
        
        {/* Sidebar */}
        <div className="appt-sidebar">
          <h3>Appointments</h3>
          
          <div className="tree-node-list">
            
            <button 
              onClick={() => setActiveNode("UpcomingAppointments")}
              className={`tree-node-btn ${activeNode === "UpcomingAppointments" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Upcoming Appointments</span>
              </div>
            </button>

            <button 
              onClick={() => {
                if (appointmentsList.length > 0) {
                  setSelectedAppointment(appointmentsList[0]);
                  setActiveNode("AppointmentDetails");
                }
              }}
              className={`tree-node-btn ${activeNode === "AppointmentDetails" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Appointment Details</span>
              </div>
            </button>

            {/* Sub-tree Status Group */}
            <div className="tree-group-box">
              <div className="tree-group-title">Appointment Status</div>
              <div className="tree-sub-list">
                <button 
                  onClick={() => setActiveNode("Pending")}
                  className={`tree-sub-btn ${activeNode === "Pending" ? "active-pending" : ""}`}
                >
                  <span className="tree-line">├──</span> Pending
                </button>
                <button 
                  onClick={() => setActiveNode("Confirmed")}
                  className={`tree-sub-btn ${activeNode === "Confirmed" ? "active-confirmed" : ""}`}
                >
                  <span className="tree-line">├──</span> Confirmed
                </button>
                <button 
                  onClick={() => setActiveNode("Cancelled")}
                  className={`tree-sub-btn ${activeNode === "Cancelled" ? "active-cancelled" : ""}`}
                >
                  <span className="tree-line">└──</span> Cancelled
                </button>
              </div>
            </div>

            <button 
              onClick={() => setActiveNode("Cancel Appointment")}
              className={`tree-node-btn ${activeNode === "Cancel Appointment" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <XCircle className="w-4 h-4 text-rose-400" />
                <span className="node-title">Cancel Appointment</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("AppointmentHistory")}
              className={`tree-node-btn ${activeNode === "AppointmentHistory" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <History className="w-4 h-4 text-indigo-400" />
                <span className="node-title">Appointment History</span>
              </div>
            </button>

          </div>
        </div>

        {/* Main Content Area Wrapper */}
        <div className="appt-content-wrapper">
          {renderMainContent()}
        </div>

      </div>
    </div>
  );
}