import React, { useState } from "react";
import { 
  Package, 
  Image as ImageIcon, 
  Users, 
  FileText, 
  Video, 
  PlusCircle, 
  UploadCloud, 
  ExternalLink 
} from "lucide-react";
import "./MyBooth.css";

export default function MyBooth() {
  // Navigation State for the 5 requested sub-pages
  const [activeTab, setActiveTab] = useState("Products");

  const renderContentByTab = () => {
    switch (activeTab) {
      case "Products":
        return (
          <div className="mybooth-content-card">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="content-inner-title">Booth Products Showcase</h3>
                <p className="content-inner-desc">Manage items, merchandise, and services displayed on your booth shelf.</p>
              </div>
              <button onClick={() => alert("Product modal/form trigger")} className="mybooth-action-btn flex items-center gap-2">
                <PlusCircle className="w-4 h-4" /> Add New Product
              </button>
            </div>

            <div className="dashboard-grid pt-2">
              <div className="item-card-box">
                <span className="text-xs text-cyan-400 font-semibold uppercase">Hardware</span>
                <h5>Smart Exhibition Kiosk v2</h5>
                <p>$1,200.00 • In Stock</p>
              </div>
              <div className="item-card-box">
                <span className="text-xs text-cyan-400 font-semibold uppercase">Software</span>
                <h5>Lead Gen Scanner App</h5>
                <p>$450.00 • Active License</p>
              </div>
              <div className="item-card-box">
                <span className="text-xs text-emerald-400 font-semibold uppercase">Accessory</span>
                <h5>Holographic Display Stand</h5>
                <p>$890.00 • Ready to Ship</p>
              </div>
            </div>
          </div>
        );

      case "Gallery":
        return (
          <div className="mybooth-content-card">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="content-inner-title">Company & Booth Photo Gallery</h3>
                <p className="content-inner-desc">Upload high-res images of your portfolio, previous setups, and team.</p>
              </div>
              <button onClick={() => alert("Upload image prompt")} className="mybooth-action-btn flex items-center gap-2">
                <UploadCloud className="w-4 h-4" /> Upload Photos
              </button>
            </div>

            <div className="dashboard-grid pt-2">
              <div className="item-card-box h-32 flex items-center justify-center bg-slate-900/40 border-dashed border-white/10 text-slate-400 text-xs text-center">
                <span>Booth Setup View 01.jpg</span>
              </div>
              <div className="item-card-box h-32 flex items-center justify-center bg-slate-900/40 border-dashed border-white/10 text-slate-400 text-xs text-center">
                <span>Exhibition Launch 02.jpg</span>
              </div>
              <div className="item-card-box h-32 flex items-center justify-center bg-slate-900/40 border-dashed border-white/10 text-slate-400 text-xs text-center">
                <span>Client Meeting 03.jpg</span>
              </div>
            </div>
          </div>
        );

      case "StaffMembers":
        return (
          <div className="mybooth-content-card">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="content-inner-title">Booth Staff & Representatives</h3>
                <p className="content-inner-desc">Assign team members who will handle visitors and live chat inquiries.</p>
              </div>
              <button onClick={() => alert("Add staff member")} className="mybooth-action-btn flex items-center gap-2">
                <PlusCircle className="w-4 h-4" /> Add Staff Member
              </button>
            </div>

            <div className="dashboard-grid pt-2">
              <div className="item-card-box">
                <div className="flex justify-between items-center">
                  <h5>Hamza Qamar</h5>
                  <span className="text-xs text-emerald-400">Lead Tech</span>
                </div>
                <p>hamza@exhibitor.com • +92 300 0000000</p>
              </div>
              <div className="item-card-box">
                <div className="flex justify-between items-center">
                  <h5>Sarah Khan</h5>
                  <span className="text-xs text-cyan-400">Sales Executive</span>
                </div>
                <p>sarah@exhibitor.com • +92 321 1111111</p>
              </div>
            </div>
          </div>
        );

      case "Brochure":
        return (
          <div className="mybooth-content-card">
            <div>
              <h3 className="content-inner-title">Company Brochure & Catalogs</h3>
              <p className="content-inner-desc">Upload PDF brochures for visitors to download directly from your booth.</p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="item-card-box flex flex-row justify-between items-center">
                <div>
                  <h5>Official Product Catalog 2026.pdf</h5>
                  <p>PDF Document • 4.2 MB • Uploaded June 2026</p>
                </div>
                <button className="text-cyan-400 text-xs font-semibold hover:underline flex items-center gap-1">
                  Download <ExternalLink className="w-3 h-3" />
                </button>
              </div>

              <div className="p-4 bg-slate-900/50 border border-dashed border-white/10 rounded-xl text-center space-y-2">
                <UploadCloud className="w-8 h-8 text-cyan-400 mx-auto" />
                <p className="text-xs text-slate-300">Drag & drop your new PDF brochure here, or browse files</p>
                <button className="mybooth-action-btn text-xs py-2">Select PDF File</button>
              </div>
            </div>
          </div>
        );

      case "CompanyVideo":
        return (
          <div className="mybooth-content-card">
            <div>
              <h3 className="content-inner-title">Company Promotional Video</h3>
              <p className="content-inner-desc">Embed your promo video link or upload an MP4 file to loop on your booth screen.</p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="video-frame-box">
                <Video className="w-12 h-12 text-cyan-400 animate-pulse" />
                <span className="text-xs font-medium text-slate-300">Active Booth Video Stream Preview</span>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">YouTube / Vimeo / Video Stream URL</label>
                <input 
                  type="text" 
                  defaultValue="https://www.youtube.com/watch?v=sample_exhibition_promo" 
                  className="mybooth-input" 
                />
              </div>

              <button onClick={() => alert("Video settings saved successfully!")} className="mybooth-action-btn">
                Save Video Configuration
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="mybooth-content-card text-center py-12 text-slate-400">
            Select a section from the left navigation tree.
          </div>
        );
    }
  };

  return (
    <div className="mybooth-container">
      
      {/* Top Header */}
      <div className="mybooth-header">
        <div>
          <h2>My Booth Management Dashboard</h2>
          <p>Customize your booth assets, products, team members, and media channels.</p>
        </div>
        <div className="text-xs text-cyan-400 bg-cyan-950/40 border border-cyan-500/30 px-3 py-1.5 rounded-lg">
          Booth #104 (Hall A) • Active
        </div>
      </div>

      {/* Main Layout with Left Pipeline Tree */}
      <div className="mybooth-layout">
        
        {/* Left Tree Sidebar */}
        <div className="mybooth-sidebar">
          <h3>Booth Assets</h3>
          
          <div className="tree-node-list">
            <button 
              onClick={() => setActiveTab("Products")}
              className={`tree-node-btn ${activeTab === "Products" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Products</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("Gallery")}
              className={`tree-node-btn ${activeTab === "Gallery" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-amber-400" />
                <span className="node-title">Gallery</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("StaffMembers")}
              className={`tree-node-btn ${activeTab === "StaffMembers" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Staff Members</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("Brochure")}
              className={`tree-node-btn ${activeTab === "Brochure" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-400" />
                <span className="node-title">Brochure</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveTab("CompanyVideo")}
              className={`tree-node-btn ${activeTab === "CompanyVideo" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <Video className="w-4 h-4 text-rose-400" />
                <span className="node-title">Company Video</span>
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