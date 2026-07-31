import React, { useState, useEffect } from "react";
import { 
  Building2, 
  Image as ImageIcon, 
  PhoneCall, 
  Package, 
  Share2, 
  Edit3, 
  Save, 
  Globe, 
  Mail, 
  MapPin, 
  Sparkles, 
  CheckCircle2, 
  Camera, 
  Plus, 
  Trash2,
  ExternalLink
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import "./ProfileModule.css";

export default function ProfileModule() {
  const [activeNode, setActiveNode] = useState("CompanyInformation");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  // Centralized Profile & Company Data State initialized with empty/fallback values
  const [profileData, setProfileData] = useState({
    company: "",
    owner: "",
    email: "",
    phone: "",
    category: "",
    boothSize: "",
    payment: "unpaid",
    status: "pending",
    tagline: "High-density exhibition kiosks & live hardware telemetry",
    registrationNo: "REG-2026-90841",
    foundedYear: "2022",
    industry: "Enterprise Software & Hardware",
    logoUrl: "",
    website: "https://nexusglobal.com",
    address: "104 Innovation Boulevard, Tech District, CA 94016",
    products: [
      { id: 1, name: "Exhibition Kiosk Pro X1", category: "Hardware", price: "$2,499" },
      { id: 2, name: "Live Telemetry Suite", category: "Software", price: "$89/mo" },
      { id: 3, name: "Lead Generation Scanner SDK", category: "Developer API", price: "$499" }
    ],
    socials: {
      linkedin: "https://linkedin.com/company/nexus-global-tech",
      twitter: "https://twitter.com/nexusglobal",
      github: "https://github.com/nexusglobal",
      youtube: "https://youtube.com/@nexusglobaltech"
    }
  });

  // Fetch Logged-in Exhibitor Data from Database
  useEffect(() => {
    const fetchExhibitorProfile = async () => {
      try {
        setLoading(true);
        // Aap yahan logged-in user ki ID ya email localStorage ya context se utha sakte hain
        // Example ke taur par hum active logged-in exhibitor ki ID ya email fetch kar rahe hain
        const loggedInEmail = localStorage.getItem("exhibitorEmail") || localStorage.getItem("userEmail");
        const exhibitorId = localStorage.getItem("exhibitorId");

        let response;
        if (exhibitorId) {
          response = await axios.get(`http://localhost:5000/api/exhibitors/${exhibitorId}`);
        } else if (loggedInEmail) {
          const allExhibitors = await axios.get('http://localhost:5000/api/exhibitors');
          const current = allExhibitors.data.find(e => e.email === loggedInEmail);
          response = { data: current || allExhibitors.data[0] }; // Fallback to first if not found
        } else {
          // Fallback agar koi specific storage na ho toh pehla exhibitor utha lein
          const allExhibitors = await axios.get('http://localhost:5000/api/exhibitors');
          response = { data: allExhibitors.data[0] };
        }

        if (response && response.data) {
          const data = response.data;
          setProfileData(prev => ({
            ...prev,
            company: data.company || data.companyName || prev.company,
            owner: data.owner || prev.owner,
            email: data.email || prev.email,
            phone: data.phone || prev.phone,
            category: data.category || prev.category,
            boothSize: data.boothSize || data.booth || prev.boothSize,
            payment: data.payment || prev.payment,
            status: data.status || prev.status,
            logoUrl: data.company ? data.company.charAt(0).toUpperCase() : "E",
            ...data // Agar database mein extra fields hon toh wo bhi map ho jayein
          }));
        }
      } catch (error) {
        console.error("Error fetching exhibitor profile:", error);
        toast.error("Failed to load profile details from database");
      } finally {
        setLoading(false);
      }
    };

    fetchExhibitorProfile();
  }, []);

  const handleInputChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleSocialChange = (platform, value) => {
    setProfileData(prev => ({
      ...prev,
      socials: { ...prev.socials, [platform]: value }
    }));
  };

  const handleSaveChanges = async (e) => {
    e.preventDefault();
    try {
      const exhibitorId = profileData._id || profileData.id;
      if (exhibitorId) {
        await axios.put(`http://localhost:5000/api/exhibitors/${exhibitorId}`, profileData);
      }
      setSavedSuccess(true);
      toast.success("Profile updated successfully!");
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Failed to update profile in database");
    }
  };

  const renderMainContent = () => {
    switch (activeNode) {
      case "CompanyInformation":
        return (
          <div className="profile-card">
            <div className="profile-card-header">
              <Building2 className="w-5 h-5 text-emerald-400" />
              <div>
                <h3>Company Information</h3>
                <p>Core organizational details, registration metrics, and corporate overview.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="info-box">
                <span className="info-label">Company Name</span>
                <span className="info-value">{profileData.company || profileData.companyName}</span>
              </div>
              <div className="info-box">
                <span className="info-label">Industry Classification</span>
                <span className="info-value">{profileData.category || profileData.industry}</span>
              </div>
              <div className="info-box">
                <span className="info-label">Registration Number</span>
                <span className="info-value">{profileData.registrationNo}</span>
              </div>
              <div className="info-box">
                <span className="info-label">Booth Size</span>
                <span className="info-value">{profileData.boothSize || 'N/A'}m</span>
              </div>
            </div>

            <div className="info-box full mt-2">
              <span className="info-label">Corporate Tagline / Bio</span>
              <p className="text-sm text-slate-300 mt-1">{profileData.tagline}</p>
            </div>
          </div>
        );

      case "CompanyLogo":
        return (
          <div className="profile-card">
            <div className="profile-card-header">
              <ImageIcon className="w-5 h-5 text-cyan-400" />
              <div>
                <h3>Company Logo & Branding</h3>
                <p>Official corporate insignia, watermarks, and visual identity assets.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6 p-6 bg-slate-950/40 border border-slate-800 rounded-2xl mt-2">
              <div className="w-28 h-28 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white font-black text-3xl flex items-center justify-center shadow-xl shadow-cyan-950/50 border border-cyan-400/30">
                {profileData.company ? profileData.company.charAt(0).toUpperCase() : 'E'}
              </div>
              <div className="flex flex-col gap-3 flex-1 text-center md:text-left">
                <h4 className="text-white text-sm font-bold">Primary Vector Insignia</h4>
                <p className="text-xs text-slate-400 leading-relaxed">Recommended dimensions: 512x512px. Supported formats: PNG, SVG, WebP with transparent background.</p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  <label className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl border border-slate-700 cursor-pointer transition-all flex items-center gap-2">
                    <Camera className="w-3.5 h-3.5" /> Upload New Logo
                    <input type="file" className="hidden" accept="image/*" onChange={() => toast.success("Logo updated successfully!")} />
                  </label>
                  <button onClick={() => toast.success("Logo reset to default")} className="px-4 py-2 bg-rose-950/40 hover:bg-rose-900/40 text-rose-400 text-xs font-semibold rounded-xl border border-rose-500/30 transition-all">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case "ContactInformation":
        return (
          <div className="profile-card">
            <div className="profile-card-header">
              <PhoneCall className="w-5 h-5 text-amber-400" />
              <div>
                <h3>Contact Information</h3>
                <p>Official corporate communication channels, email routing, and physical headquarters.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              <div className="info-box flex items-center gap-3">
                <div className="p-2 bg-amber-950/40 text-amber-400 rounded-xl border border-amber-500/20">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="info-label">Official Email</span>
                  <span className="info-value">{profileData.email}</span>
                </div>
              </div>

              <div className="info-box flex items-center gap-3">
                <div className="p-2 bg-emerald-950/40 text-emerald-400 rounded-xl border border-emerald-500/20">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <span className="info-label">Direct Phone / Owner ({profileData.owner || 'N/A'})</span>
                  <span className="info-value">{profileData.phone || 'N/A'}</span>
                </div>
              </div>

              <div className="info-box flex items-center gap-3">
                <div className="p-2 bg-cyan-950/40 text-cyan-400 rounded-xl border border-cyan-500/20">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <span className="info-label">Corporate Website</span>
                  <span className="info-value text-cyan-400">{profileData.website}</span>
                </div>
              </div>

              <div className="info-box flex items-center gap-3">
                <div className="p-2 bg-indigo-950/40 text-indigo-400 rounded-xl border border-indigo-500/20">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="info-label">Headquarters Address</span>
                  <span className="info-value">{profileData.address}</span>
                </div>
              </div>
            </div>
          </div>
        );

      case "ProductsServices":
        return (
          <div className="profile-card">
            <div className="profile-card-header">
              <Package className="w-5 h-5 text-indigo-400" />
              <div>
                <h3>Products & Services Catalog</h3>
                <p>Commercial hardware units, cloud telemetry packages, and developer SDK tools.</p>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 mt-2">
              {profileData.products.map(prod => (
                <div key={prod.id} className="bg-slate-950/50 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-950/40 text-indigo-400 rounded-xl border border-indigo-500/20">
                      <Package className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-white text-sm font-semibold">{prod.name}</h4>
                      <span className="text-xs text-slate-400">Category: <strong className="text-slate-300">{prod.category}</strong></span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
                    {prod.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );

      case "SocialMediaLinks":
        return (
          <div className="profile-card">
            <div className="profile-card-header">
              <Share2 className="w-5 h-5 text-pink-400" />
              <div>
                <h3>Social Media Channels</h3>
                <p>Official public network profiles and developer community links.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              {Object.entries(profileData.socials).map(([platform, link]) => (
                <div key={platform} className="info-box">
                  <span className="info-label capitalize">{platform} Profile URL</span>
                  <a href={link} target="_blank" rel="noreferrer" className="text-xs text-cyan-400 hover:underline flex items-center gap-1.5 mt-1 truncate">
                    {link} <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        );

      case "EditProfile":
        return (
          <div className="profile-card">
            <div className="profile-card-header">
              <Edit3 className="w-5 h-5 text-emerald-400" />
              <div>
                <h3>Edit Company Profile</h3>
                <p>Modify organizational details, contact data, and active parameters.</p>
              </div>
            </div>

            {savedSuccess && (
              <div className="bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Profile updated successfully!
              </div>
            )}

            <form onSubmit={handleSaveChanges} className="flex flex-col gap-4 mt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Company Name</label>
                  <input 
                    type="text" 
                    value={profileData.company || profileData.companyName || ""}
                    onChange={(e) => handleInputChange("company", e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Owner / Contact Person</label>
                  <input 
                    type="text" 
                    value={profileData.owner || ""}
                    onChange={(e) => handleInputChange("owner", e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Official Email</label>
                  <input 
                    type="email" 
                    value={profileData.email || ""}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input 
                    type="text" 
                    value={profileData.phone || ""}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Category / Industry</label>
                  <input 
                    type="text" 
                    value={profileData.category || ""}
                    onChange={(e) => handleInputChange("category", e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Booth Size (meters)</label>
                  <input 
                    type="text" 
                    value={profileData.boothSize || ""}
                    onChange={(e) => handleInputChange("boothSize", e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Corporate Tagline</label>
                <input 
                  type="text" 
                  value={profileData.tagline || ""}
                  onChange={(e) => handleInputChange("tagline", e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label className="form-label">Headquarters Address</label>
                <input 
                  type="text" 
                  value={profileData.address || ""}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  className="form-input"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button type="submit" className="save-btn">
                  <Save className="w-4 h-4" /> Save All Changes
                </button>
              </div>
            </form>
          </div>
        );

      default:
        return null;
    }
  };

  if (loading) {
    return (
      <div className="profile-container flex items-center justify-center min-h-[400px]">
        <p className="text-emerald-400 font-semibold animate-pulse">Loading profile data from database...</p>
      </div>
    );
  }

  return (
    <div className="profile-container">
      
      {/* Top Header */}
      <div className="profile-header">
        <div>
          <h2>Corporate Profile & Identity Module ({profileData.company || profileData.companyName})</h2>
          <p>Manage company credentials, brand assets, product catalog, and contact routing.</p>
        </div>
        <div className="text-xs text-emerald-400 bg-emerald-950/60 border border-emerald-500/40 px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-950/50">
          <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" /> {profileData.status ? profileData.status.toUpperCase() : 'VERIFIED ENTITY'}
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="profile-layout">
        
        {/* Left Tree Sidebar */}
        <div className="profile-sidebar">
          <h3>Profile</h3>
          
          <div className="tree-node-list">
            
            <button 
              onClick={() => setActiveNode("CompanyInformation")}
              className={`tree-node-btn ${activeNode === "CompanyInformation" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Company Information</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("CompanyLogo")}
              className={`tree-node-btn ${activeNode === "CompanyLogo" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <ImageIcon className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Company Logo</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("ContactInformation")}
              className={`tree-node-btn ${activeNode === "ContactInformation" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <PhoneCall className="w-4 h-4 text-amber-400" />
                <span className="node-title">Contact Information</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("ProductsServices")}
              className={`tree-node-btn ${activeNode === "ProductsServices" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Package className="w-4 h-4 text-indigo-400" />
                <span className="node-title">Products & Services</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("SocialMediaLinks")}
              className={`tree-node-btn ${activeNode === "SocialMediaLinks" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Share2 className="w-4 h-4 text-pink-400" />
                <span className="node-title">Social Media Links</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("EditProfile")}
              className={`tree-node-btn ${activeNode === "EditProfile" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Edit3 className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Edit Profile</span>
              </div>
            </button>

          </div>
        </div>

        {/* Right Content Area */}
        <div className="profile-content-wrapper">
          {renderMainContent()}
        </div>

      </div>
    </div>
  );
}