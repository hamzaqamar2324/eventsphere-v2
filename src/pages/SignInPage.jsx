import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import "./SignIn.css";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ADMIN_CREDENTIALS = {
  email: "admin@eventsphere.io",
  password: "adminpassword123",
  name: "Admin" // Admin ka name set kiya
};

export default function SignInPage({ onSwitchToSignUp }) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [popup, setPopup] = useState({ show: false, message: "", type: "success" });

  const infoRef = useRef(null);

  useEffect(() => {
    if (!infoRef.current) return;
    gsap.fromTo(
      infoRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out" }
    );
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const showNotification = (msg, type = "success") => {
    setPopup({ show: true, message: msg, type });
    setTimeout(() => setPopup({ show: false, message: "", type: "success" }), 2500);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!EMAIL_REGEX.test(formData.email)) newErrors.email = "Enter valid email";
    if (!formData.password) newErrors.password = "Password is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showNotification("Fix errors before submitting", "error");
      return;
    }
    
    setIsSubmitting(true);
    const enteredEmail = formData.email.trim().toLowerCase();
    const enteredPassword = formData.password;

    // --- 1. ADMIN LOGIN LOGIC ---
    if (enteredEmail === ADMIN_CREDENTIALS.email && enteredPassword === ADMIN_CREDENTIALS.password) {
      const visitKey = `visited_${enteredEmail}`;
      const hasLoggedInBefore = localStorage.getItem(visitKey);
      const adminName = ADMIN_CREDENTIALS.name;

      if (!hasLoggedInBefore) {
        showNotification(`Welcome, ${adminName}! 🚀`, "success");
        localStorage.setItem(visitKey, "true");
      } else {
        showNotification(`Welcome back, ${adminName}! 🎉`, "success");
      }

      localStorage.setItem("userRole", "admin");
      localStorage.setItem("userEmail", enteredEmail);
      localStorage.setItem("userName", adminName);

      setTimeout(() => { window.location.href = "/admin"; }, 1500);
      return;
    }

    // --- 2. NORMAL USER / EXHIBITOR LOGIC ---
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: enteredEmail, password: enteredPassword }),
      });

      const data = await response.json();

      if (response.ok) {
        // Backend se user ka name extract karna (Different possibilities handle kiye hain)
        const userData = data.user || data.result || data.data || data;
        const userName = userData.fullName || userData.name || userData.username || enteredEmail.split('@')[0];
        const userRole = (userData.role || "attendee").toLowerCase();
        
        const visitKey = `visited_${enteredEmail}`;
        const hasLoggedInBefore = localStorage.getItem(visitKey);

        // Name ke saath Greeting logic
        if (!hasLoggedInBefore) {
          showNotification(`Welcome, ${userName}! `, "success");
          localStorage.setItem(visitKey, "true"); // Pehli baar login mark kar diya
        } else {
          showNotification(`Welcome back, ${userName}! `, "success");
        }

        // Session data store karna
        localStorage.setItem("userRole", userRole);
        localStorage.setItem("userEmail", enteredEmail);
        localStorage.setItem("userName", userName);
        if (data.token) localStorage.setItem("token", data.token);

        setTimeout(() => {
          if (userRole === "exhibitor") window.location.href = "/ExhibitorDashboard";
          else if (userRole === "admin") window.location.href = "/admin";
          else window.location.href = "/AttendeeDashboard";
        }, 1500);

      } else {
        throw new Error(data.error || data.message || "Invalid Email or Password");
      }
    } catch (err) {
      showNotification(err.message || "Server connection failed", "error");
      setIsSubmitting(false);
    }
  };

  return (
    <div className="signin-page-wrapper-inner">
      {popup.show && (
        <div className={`signin-toast-popup ${popup.type === "error" ? "error" : ""}`}>
          <span className="toast-icon">{popup.type === "error" ? "⚠️" : "✅"}</span>
          {popup.message}
        </div>
      )}

      <div className="signin-container-card">
        <div className="signin-split-layout">
          <div className="signin-form-workspace">
            <p className="signin-eyebrow">Secure Access</p>
            <h2 className="signin-title">Sign In</h2>
            <p className="signin-subtitle">Enter your credentials to continue</p>

            <form onSubmit={handleSubmit} className="signin-actual-form" noValidate>
              <div className={`signin-field-container ${errors.email ? "has-field-error" : ""}`}>
                <input type="email" name="email" placeholder=" " value={formData.email || ""} onChange={handleChange} required />
                <label className="signin-floating-label">Email Address</label>
                {errors.email && <div className="signin-validation-err">{errors.email}</div>}
              </div>

              <div className={`signin-field-container ${errors.password ? "has-field-error" : ""}`}>
                <input type="password" name="password" placeholder=" " value={formData.password || ""} onChange={handleChange} required />
                <label className="signin-floating-label">Password</label>
                {errors.password && <div className="signin-validation-err">{errors.password}</div>}
              </div>

              <button type="submit" className="signin-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? <><span className="signin-spinner"></span> Signing In...</> : "Sign In →"}
              </button>
            </form>

            <p className="signin-footer-redirect">
              Don't have an account?{" "}
              <button type="button" onClick={onSwitchToSignUp} className="signin-redirect-link-btn">Create Account</button>
            </p>
          </div>

          <div className="signin-info-column" ref={infoRef}>
            <div className="signin-glowing-sphere-wrapper">
              <div className="signin-pulsing-sphere"></div>
            </div>
            <p className="signin-brand-logo">EVENT<span>SPHERE</span></p>
            <h3 className="signin-info-title">Welcome Back, <span>Innovator</span></h3>
            <p className="signin-info-desc">Access your dashboard, manage your exhibition booths, and connect with global industry leaders.</p>
          </div>
        </div>
      </div>
    </div>
  );
}