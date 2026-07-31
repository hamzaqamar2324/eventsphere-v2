import React, { useState, useEffect } from "react";
import { User, Lock, Sliders, Save, CheckCircle2, ShieldCheck, Mail, Phone, Building, Loader2 } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import "./Profile.css";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("edit-profile");
  const [loading, setLoading] = useState(false);
  const [fetchingUser, setFetchingUser] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");

  // Form States
  const [profileData, setProfileData] = useState({
    fullName: "",
    email: "",
    contact: "",
    title: "",
    company: ""
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
  });

  const [preferences, setPreferences] = useState({
    emailAlerts: true,
    smsReminders: false,
    sessionNotifs: true,
    publicProfile: true
  });

  // --- 1. DYNAMIC FETCH: Direct MongoDB se Fresh User Data Load karein ---
  useEffect(() => {
    const fetchUserData = async () => {
      const token = localStorage.getItem("token");
      if (!token) {
        setFetchingUser(false);
        return;
      }

      try {
        const response = await axios.get("http://localhost:5000/api/users/me", {
          headers: { Authorization: `Bearer ${token}` }
        });

        const user = response.data;
        if (user) {
          setProfileData({
            fullName: user.fullName || user.username || "",
            email: user.email || "",
            contact: user.contact || "",
            title: user.title || "",
            company: user.company || ""
          });

          // Sync with LocalStorage
          const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
          localStorage.setItem("user", JSON.stringify({ ...storedUser, ...user }));
        }
      } catch (error) {
        console.error("Failed to fetch fresh user data", error);
        // Fallback to LocalStorage if API fails
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setProfileData({
            fullName: parsedUser.fullName || "",
            email: parsedUser.email || "",
            contact: parsedUser.contact || "",
            title: parsedUser.title || "",
            company: parsedUser.company || ""
          });
        }
      } finally {
        setFetchingUser(false);
      }
    };

    fetchUserData();
  }, []);

  const handleProfileChange = (e) => {
    setProfileData({ ...profileData, [e.target.name]: e.target.value });
  };

  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  const handlePreferenceToggle = (key) => {
    setPreferences({ ...preferences, [key]: !preferences[key] });
  };

  // --- 2. DYNAMIC SAVE: MongoDB + LocalStorage Sync ---
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Unauthorized. Please login again.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.put(
        "http://localhost:5000/api/users/profile",
        profileData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success("Profile updated successfully!");
      setSuccessMessage("Profile details updated successfully!");

      // Update LocalStorage to keep header/navbar in sync instantly
      const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
      const updatedUser = { ...storedUser, ...response.data.user };
      localStorage.setItem("user", JSON.stringify(updatedUser));

      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  // --- 3. Change Password (UNCHANGED) ---
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords do not match!");
      return;
    }
    if (passwordData.newPassword.length < 8) {
      toast.error("Password must be at least 8 characters long.");
      return;
    }

    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Unauthorized. Please login again.");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.put(
        "http://localhost:5000/api/users/change-password",
        {
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      toast.success(response.data.message || "Password updated successfully!");
      setSuccessMessage("Password updated successfully!");
      setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      toast.error(error.response?.data?.error || "Failed to update password");
    } finally {
      setLoading(false);
    }
  };

  const handlePreferencesSave = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      await axios.put(
        "http://localhost:5000/api/users/notifications",
        preferences,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Preferences updated successfully!");
      setSuccessMessage("Preferences updated successfully!");
      setTimeout(() => setSuccessMessage(""), 3000);
    } catch (error) {
      toast.error("Failed to update preferences");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-container">
      {/* Header Section */}
      <div className="profile-header">
        <div>
          <h2>Account Settings & Profile</h2>
          <p>Manage your personal information, security credentials, and app preferences.</p>
        </div>
      </div>

      {successMessage && (
        <div className="profile-success-banner">
          <CheckCircle2 className="w-5 h-5 text-cyan-400" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Profile Layout */}
      <div className="profile-layout">
        {/* Sidebar Tabs */}
        <div className="profile-sidebar">
          <button 
            className={`profile-tab-btn ${activeTab === "edit-profile" ? "active" : ""}`}
            onClick={() => setActiveTab("edit-profile")}
          >
            <User className="w-4 h-4 mr-2" /> Edit Profile
          </button>
          <button 
            className={`profile-tab-btn ${activeTab === "change-password" ? "active" : ""}`}
            onClick={() => setActiveTab("change-password")}
          >
            <Lock className="w-4 h-4 mr-2" /> Change Password
          </button>
          <button 
            className={`profile-tab-btn ${activeTab === "preferences" ? "active" : ""}`}
            onClick={() => setActiveTab("preferences")}
          >
            <Sliders className="w-4 h-4 mr-2" /> Preferences
          </button>
        </div>

        {/* Content Area */}
        <div className="profile-content-card">
          
          {/* 1. Edit Profile */}
          {activeTab === "edit-profile" && (
            <form onSubmit={handleProfileSubmit} className="profile-form">
              <div className="section-title-box">
                <User className="w-5 h-5 text-cyan-400" />
                <h3>Personal Information</h3>
              </div>

              {fetchingUser ? (
                <div className="flex items-center justify-center p-8 text-cyan-400">
                  <Loader2 className="w-6 h-6 animate-spin mr-2" /> Loading User Profile...
                </div>
              ) : (
                <>
                  <div className="form-grid">
                    <div className="form-field">
                      <label>Full Name</label>
                      <div className="input-with-icon">
                        <User className="w-4 h-4 field-icon" />
                        <input 
                          type="text" 
                          name="fullName" 
                          value={profileData.fullName} 
                          onChange={handleProfileChange} 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Email Address</label>
                      <div className="input-with-icon">
                        <Mail className="w-4 h-4 field-icon" />
                        <input 
                          type="email" 
                          name="email" 
                          value={profileData.email} 
                          onChange={handleProfileChange} 
                          required 
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Phone Number</label>
                      <div className="input-with-icon">
                        <Phone className="w-4 h-4 field-icon" />
                        <input 
                          type="text" 
                          name="contact" 
                          value={profileData.contact} 
                          onChange={handleProfileChange} 
                        />
                      </div>
                    </div>

                    <div className="form-field">
                      <label>Designation / Title</label>
                      <div className="input-with-icon">
                        <ShieldCheck className="w-4 h-4 field-icon" />
                        <input 
                          type="text" 
                          name="title" 
                          value={profileData.title} 
                          onChange={handleProfileChange} 
                        />
                      </div>
                    </div>

                    <div className="form-field full-width">
                      <label>Organization / Company</label>
                      <div className="input-with-icon">
                        <Building className="w-4 h-4 field-icon" />
                        <input 
                          type="text" 
                          name="company" 
                          value={profileData.company} 
                          onChange={handleProfileChange} 
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="profile-save-btn" disabled={loading}>
                    {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} 
                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </>
              )}
            </form>
          )}

          {/* 2. Change Password */}
          {activeTab === "change-password" && (
            <form onSubmit={handlePasswordSubmit} className="profile-form">
              <div className="section-title-box">
                <Lock className="w-5 h-5 text-cyan-400" />
                <h3>Security & Password</h3>
              </div>

              <div className="form-grid single-col">
                <div className="form-field">
                  <label>Current Password</label>
                  <input 
                    type="password" 
                    name="currentPassword" 
                    placeholder="••••••••••••"
                    value={passwordData.currentPassword} 
                    onChange={handlePasswordChange} 
                    required 
                  />
                </div>

                <div className="form-field">
                  <label>New Password</label>
                  <input 
                    type="password" 
                    name="newPassword" 
                    placeholder="••••••••••••"
                    value={passwordData.newPassword} 
                    onChange={handlePasswordChange} 
                    required 
                  />
                </div>

                <div className="form-field">
                  <label>Confirm New Password</label>
                  <input 
                    type="password" 
                    name="confirmPassword" 
                    placeholder="••••••••••••"
                    value={passwordData.confirmPassword} 
                    onChange={handlePasswordChange} 
                    required 
                  />
                </div>
              </div>

              <button type="submit" className="profile-save-btn" disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} 
                {loading ? "Updating..." : "Update Password"}
              </button>
            </form>
          )}

          {/* 3. Preferences */}
          {activeTab === "preferences" && (
            <form onSubmit={handlePreferencesSave} className="profile-form">
              <div className="section-title-box">
                <Sliders className="w-5 h-5 text-cyan-400" />
                <h3>Notification & Display Preferences</h3>
              </div>

              <div className="toggles-list">
                <div className="toggle-item">
                  <div className="toggle-info">
                    <h4>Email Notifications</h4>
                    <p>Receive weekly event briefs and digital brochures via email.</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.emailAlerts} 
                      onChange={() => handlePreferenceToggle("emailAlerts")} 
                    />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <h4>SMS Reminders</h4>
                    <p>Get text alerts 15 minutes before your bookmarked sessions start.</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.smsReminders} 
                      onChange={() => handlePreferenceToggle("smsReminders")} 
                    />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <h4>Session Update Popups</h4>
                    <p>Show instant popup alerts if room locations or schedules change.</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.sessionNotifs} 
                      onChange={() => handlePreferenceToggle("sessionNotifs")} 
                    />
                    <span className="slider round"></span>
                  </label>
                </div>

                <div className="toggle-item">
                  <div className="toggle-info">
                    <h4>Public Attendee Directory</h4>
                    <p>Allow other exhibitors and attendees to view your profile in networking channels.</p>
                  </div>
                  <label className="switch">
                    <input 
                      type="checkbox" 
                      checked={preferences.publicProfile} 
                      onChange={() => handlePreferenceToggle("publicProfile")} 
                    />
                    <span className="slider round"></span>
                  </label>
                </div>
              </div>

              <button type="submit" className="profile-save-btn" disabled={loading}>
                {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />} 
                {loading ? "Saving..." : "Save Preferences"}
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}