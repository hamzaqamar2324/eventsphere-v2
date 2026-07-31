import React, { useState } from "react";
import { 
  Users, 
  UserCheck, 
  FileSpreadsheet, 
  PhoneCall, 
  Download, 
  ExternalLink,
  Mail,
  Building
} from "lucide-react";
import "./VisitorLeads.css";

export default function VisitorLeads() {
  const [activeTab, setActiveTab] = useState("InterestedVisitors");

  // Mock Leads Data
  const leadsList = [
    { id: 1, name: "Alexander Wright", company: "Nexus Global Tech", email: "alex@nexus.com", phone: "+1 (555) 234-5678", interest: "High - Requested Catalog" },
    { id: 2, name: "Fatima Al-Mansoori", company: "Dubai Innovations", email: "fatima@dubaiinno.ae", phone: "+971 50 123 4567", interest: "Medium - Booth Visit" },
    { id: 3, name: "David Chen", company: "Pacific Logistics", email: "d.chen@paclog.com", phone: "+1 (555) 890-1234", interest: "High - Direct Partnership" },
  ];

  const renderContentByTab = () => {
    switch (activeTab) {
      case "InterestedVisitors":
        return (
          <div className="leads-content-card">
            <div>
              <h3 className="content-inner-title">Interested Visitors Pipeline</h3>
              <p className="content-inner-desc">Visitors who scanned your booth code or engaged with your product displays.</p>
            </div>

            <div className="overflow-x-auto pt-2">
              <table className="leads-table">
                <thead>
                  <tr>
                    <th>Visitor Name</th>
                    <th>Company</th>
                    <th>Email Address</th>
                    <th>Engagement Level</th>
                  </tr>
                </thead>
                <tbody>
                  {leadsList.map((lead) => (
                    <tr key={lead.id}>
                      <td className="font-semibold text-white">{lead.name}</td>
                      <td>{lead.company}</td>
                      <td>{lead.email}</td>
                      <td>
                        <span className="text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 px-2.5 py-1 rounded-md text-xs font-medium">
                          {lead.interest}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case "DownloadExcel":
        return (
          <div className="leads-content-card">
            <div>
              <h3 className="content-inner-title">Export Leads to Spreadsheet</h3>
              <p className="content-inner-desc">Download your complete visitor interaction log in CSV or Excel format.</p>
            </div>

            <div className="export-card-box mt-2">
              <FileSpreadsheet className="w-12 h-12 text-emerald-400 animate-bounce" />
              <div className="space-y-1">
                <h5 className="text-white font-semibold text-base">Visitor_Leads_HallA_Booth104.xlsx</h5>
                <p className="text-xs text-slate-400">Includes contact information, survey responses, and timestamp logs.</p>
              </div>
              <button onClick={() => alert("Excel file downloaded successfully!")} className="lead-action-btn flex items-center gap-2">
                <Download className="w-4 h-4" /> Download Excel Report
              </button>
            </div>
          </div>
        );

      case "ContactDetails":
        return (
          <div className="leads-content-card">
            <div>
              <h3 className="content-inner-title">Direct Contact Directories</h3>
              <p className="content-inner-desc">Quick-access phone numbers and direct communication lines for high-priority leads.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {leadsList.map((lead) => (
                <div key={lead.id} className="export-card-box items-start text-left p-4">
                  <div className="flex justify-between items-center w-full">
                    <h5 className="text-white font-semibold">{lead.name}</h5>
                    <span className="text-xs text-emerald-400 bg-emerald-950/40 border border-emerald-500/30 px-2 py-0.5 rounded">Verified</span>
                  </div>
                  <div className="space-y-1.5 text-xs text-slate-300 w-full">
                    <p className="flex items-center gap-2"><Building className="w-3.5 h-3.5 text-cyan-400" /> {lead.company}</p>
                    <p className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-indigo-400" /> {lead.email}</p>
                    <p className="flex items-center gap-2"><PhoneCall className="w-3.5 h-3.5 text-amber-400" /> {lead.phone}</p>
                  </div>
                  <button onClick={() => alert(`Calling ${lead.name} at ${lead.phone}`)} className="lead-action-btn text-xs py-2 w-full text-center">
                    Initiate Direct Call
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return (
          <div className="leads-content-card text-center py-12 text-slate-400">
            Select a section from the navigation pipeline.
          </div>
        );
    }
  };

  return (
    <div className="leads-container">
      
      {/* Top Header */}
      <div className="leads-header">
        <div>
          <h2>Visitor Leads & CRM Management</h2>
          <p>Track interested visitors, download spreadsheets, and manage contact records.</p>
        </div>
        <div className="text-xs text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 px-3 py-1.5 rounded-lg">
          3 Active Leads Captured Today
        </div>
      </div>

      {/* Main Layout */}
      <div className="leads-layout">
        
        {/* Left Tree Sidebar */}
        <div className="leads-sidebar">
          <h3>Lead Pipeline</h3>
          
          <div className="tree-node-list">
            <button 
              onClick={() => setActiveTab("InterestedVisitors")}
              className={`tree-node-btn ${activeTab === "InterestedVisitors" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Interested Visitors</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("DownloadExcel")}
              className={`tree-node-btn ${activeTab === "DownloadExcel" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Download Excel</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("ContactDetails")}
              className={`tree-node-btn ${activeTab === "ContactDetails" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-amber-400" />
                <span className="node-title">Contact Details</span>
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