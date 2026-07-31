import { useState, useEffect } from 'react';
import { 
  Lock, 
  Bell, 
  ShieldCheck, 
  LogOut, 
  Save, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  AlertTriangle,
  Radio,
  Loader2,
  Globe,
  Mail,
  CreditCard,
  Server
} from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import "./SettingsModule.css";

export default function SettingsModule() {
  const [activeNode, setActiveNode] = useState("ChangePassword");
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  // Password state
  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });
  const [showPass, setShowPass] = useState(false);

  // Notification settings state
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsSecurity: false,
    pushExhibition: true,
    weeklyDigest: false,
    criticalTelemetry: true
  });

  // Privacy settings state
  const [privacy, setPrivacy] = useState({
    profileVisibility: "Public",
    activityStatus: true,
    dataSharingTelemetry: true,
    twoFactorAuth: true
  });

  // --- Dynamic Password Submission ---
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New password and confirmation do not match!");
      return;
    }
    if (passwordData.newPassword.length < 8) {
      toast.error("New password must be at least 8 characters long.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Aap logged in nahi hain. Please dobara login karein!");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.put(
        'http://localhost:5000/api/users/change-password', 
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      toast.success(response.data.message || "Password updated successfully!");
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      const errorMsg = error.response?.data?.error || error.response?.data?.message || "Failed to update password";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  // --- Dynamic Toggle Handler ---
  const handleToggle = async (type, setter, key) => {
    const updatedValue = !type[key];
    setter(prev => ({ ...prev, [key]: updatedValue }));

    const token = localStorage.getItem("token");

    try {
      const endpoint = key.includes('email') || key.includes('sms') || key.includes('push') || key.includes('Digest') || key.includes('Telemetry') 
        ? 'http://localhost:5000/api/users/notifications' 
        : 'http://localhost:5000/api/users/privacy';

      await axios.put(
        endpoint, 
        { [key]: updatedValue },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (error) {
      toast.error("Failed to sync preference with server");
      setter(prev => ({ ...prev, [key]: !updatedValue }));
    }
  };

  // --- Dynamic Select Change Handler ---
  const handlePrivacyChange = async (e) => {
    const value = e.target.value;
    setPrivacy(prev => ({ ...prev, profileVisibility: value }));

    const token = localStorage.getItem("token");

    try {
      await axios.put(
        'http://localhost:5000/api/users/privacy', 
        { profileVisibility: value },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 2000);
    } catch (error) {
      toast.error("Failed to update profile visibility");
    }
  };

  const renderMainContent = () => {
    switch (activeNode) {
      case "ChangePassword":
        return (
          <div className="settings-card">
            <div className="settings-card-header">
              <Lock className="w-5 h-5 text-indigo-400" />
              <div>
                <h3>Change Password</h3>
                <p>Update your account access credentials and enforce strong cryptographic standards.</p>
              </div>
            </div>

            {savedSuccess && (
              <div className="bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Credentials updated successfully!
              </div>
            )}

            <form onSubmit={handlePasswordSubmit} className="flex flex-col gap-4 mt-2">
              <div className="form-group">
                <label className="form-label">Current Password</label>
                <div className="relative">
                  <input 
                    type={showPass ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                    placeholder="Enter current password"
                    className="form-input pr-10"
                    required
                  />
                  <button 
                    type="button" 
                    onClick={() => setShowPass(!showPass)} 
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">New Password</label>
                <input 
                  type={showPass ? "text" : "password"}
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  placeholder="Enter new password (min. 8 chars)"
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input 
                  type={showPass ? "text" : "password"}
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  placeholder="Re-enter new password"
                  className="form-input"
                  required
                />
              </div>

              <div className="flex justify-end pt-2">
                <button type="submit" className="save-btn flex items-center gap-2" disabled={loading}>
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />} 
                  {loading ? "Updating..." : "Update Password"}
                </button>
              </div>
            </form>
          </div>
        );

      case "NotificationSettings":
        return (
          <div className="settings-card">
            <div className="settings-card-header">
              <Bell className="w-5 h-5 text-cyan-400" />
              <div>
                <h3>Notification Settings</h3>
                <p>Configure real-time alert channels, SMS dispatch rules, and digest preferences.</p>
              </div>
            </div>

            {savedSuccess && (
              <div className="bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Notification preferences updated!
              </div>
            )}

            <div className="flex flex-col gap-3 mt-2">
              <div className="toggle-row">
                <div>
                  <h4 className="text-white text-sm font-semibold">Email Alerts</h4>
                  <p className="text-xs text-slate-400">Receive administrative summaries and updates via registered email.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.emailAlerts} 
                    onChange={() => handleToggle(notifications, setNotifications, "emailAlerts")} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-row">
                <div>
                  <h4 className="text-white text-sm font-semibold">SMS Security Dispatches</h4>
                  <p className="text-xs text-slate-400">Instant SMS texts for unauthorized logins and gateway breaches.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.smsSecurity} 
                    onChange={() => handleToggle(notifications, setNotifications, "smsSecurity")} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-row">
                <div>
                  <h4 className="text-white text-sm font-semibold">Exhibition Kiosk Push Notifications</h4>
                  <p className="text-xs text-slate-400">Live hardware telemetry alerts and booth traffic spikes.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.pushExhibition} 
                    onChange={() => handleToggle(notifications, setNotifications, "pushExhibition")} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-row">
                <div>
                  <h4 className="text-white text-sm font-semibold">Critical Telemetry Warnings</h4>
                  <p className="text-xs text-slate-400">Immediate high-priority alarms for system failures.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={notifications.criticalTelemetry} 
                    onChange={() => handleToggle(notifications, setNotifications, "criticalTelemetry")} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        );

      case "PrivacySettings":
        return (
          <div className="settings-card">
            <div className="settings-card-header">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <div>
                <h3>Privacy & Security Settings</h3>
                <p>Manage visibility matrices, multi-factor authentication, and data sharing protocols.</p>
              </div>
            </div>

            {savedSuccess && (
              <div className="bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 px-4 py-3 rounded-xl text-xs font-semibold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> Privacy settings saved successfully!
              </div>
            )}

            <div className="flex flex-col gap-4 mt-2">
              <div className="form-group">
                <label className="form-label">Profile Public Visibility</label>
                <select 
                  value={privacy.profileVisibility}
                  onChange={handlePrivacyChange}
                  className="form-input bg-slate-900"
                >
                  <option value="Public">Public (Visible to all summit attendees)</option>
                  <option value="OrganizersOnly">Organizers Only</option>
                  <option value="Private">Private (Hidden from directories)</option>
                </select>
              </div>

              <div className="toggle-row">
                <div>
                  <h4 className="text-white text-sm font-semibold">Two-Factor Authentication (2FA)</h4>
                  <p className="text-xs text-slate-400">Require cryptographic verification code on every new sign-in.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={privacy.twoFactorAuth} 
                    onChange={() => handleToggle(privacy, setPrivacy, "twoFactorAuth")} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>

              <div className="toggle-row">
                <div>
                  <h4 className="text-white text-sm font-semibold">Share Hardware Telemetry Data</h4>
                  <p className="text-xs text-slate-400">Contribute anonymous performance logs to system analytics.</p>
                </div>
                <label className="switch">
                  <input 
                    type="checkbox" 
                    checked={privacy.dataSharingTelemetry} 
                    onChange={() => handleToggle(privacy, setPrivacy, "dataSharingTelemetry")} 
                  />
                  <span className="slider round"></span>
                </label>
              </div>
            </div>
          </div>
        );

      case "Logout":
        return (
          <div className="settings-card border-rose-500/30">
            <div className="settings-card-header">
              <LogOut className="w-5 h-5 text-rose-400" />
              <div>
                <h3>Terminate Active Session</h3>
                <p>Securely sign out of your account and clear all local access tokens.</p>
              </div>
            </div>

            <div className="bg-rose-950/30 border border-rose-500/20 p-6 rounded-2xl flex flex-col gap-4 mt-2">
              <div className="flex items-center gap-3 text-rose-400">
                <AlertTriangle className="w-6 h-6 flex-shrink-0" />
                <p className="text-xs leading-relaxed font-medium">
                  Signing out will terminate your current active cryptographic session. You will be required to re-authenticate with your credentials to access the portal dashboard.
                </p>
              </div>
              <div className="flex justify-end pt-2">
                <button 
                  onClick={() => {
                    localStorage.removeItem("token");
                    toast.success("Session terminated securely.");
                    window.location.href = "/login";
                  }}
                  className="px-6 py-3 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-rose-950/50 transition-all cursor-pointer flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" /> Confirm & Logout Securely
                </button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="settings-container">
      <div className="settings-header">
        <div>
          <h2>System Control & Security Settings</h2>
          <p>Manage access credentials, notification streams, privacy matrices, and session controls.</p>
        </div>
        <div className="text-xs text-indigo-400 bg-indigo-950/60 border border-indigo-500/40 px-3.5 py-2 rounded-xl flex items-center gap-2 shadow-lg shadow-indigo-950/50">
          <Radio className="w-4 h-4 text-indigo-400 animate-pulse" /> Secure Enclave Active
        </div>
      </div>

      <div className="settings-layout">
        <div className="settings-sidebar">
          <h3>Settings</h3>
          
          <div className="tree-node-list">
            <button 
              onClick={() => setActiveNode("ChangePassword")}
              className={`tree-node-btn ${activeNode === "ChangePassword" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Lock className="w-4 h-4 text-indigo-400" />
                <span className="node-title">Change Password</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("NotificationSettings")}
              className={`tree-node-btn ${activeNode === "NotificationSettings" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <Bell className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Notification Settings</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("PrivacySettings")}
              className={`tree-node-btn ${activeNode === "PrivacySettings" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Privacy Settings</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveNode("Logout")}
              className={`tree-node-btn logout-node ${activeNode === "Logout" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2.5">
                <LogOut className="w-4 h-4 text-rose-400" />
                <span className="node-title text-rose-400">Logout</span>
              </div>
            </button>
          </div>
        </div>

        <div className="settings-content-wrapper">
          {renderMainContent()}
        </div>
      </div>
    </div>
  );
}