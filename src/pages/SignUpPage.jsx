import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import gsap from "gsap";
import "./SignUp.css";

const ROLE_TABS = [
  { key: "attendee", label: "Attendee", icon: "👥" },
  { key: "exhibitor", label: "Exhibitor", icon: "🏢" },
];

const ROLE_FIELDS = {
  attendee: [
    { name: "fullName", label: "Full Name", type: "text" },
    { name: "email", label: "Work Email", type: "email" },
    { name: "company", label: "Company / Organization", type: "text" },
    { name: "title", label: "Job Title", type: "text" },
    { name: "password", label: "Password", type: "password" },
  ],
  exhibitor: [
    { name: "company", label: "Company Name", type: "text" },
    { name: "contact", label: "Contact Person", type: "text" },
    { name: "email", label: "Business Email", type: "email" },
    {
      name: "boothSize",
      label: "Preferred Booth Size",
      type: "select",
      options: ["Small (3x3m)", "Medium (6x6m)", "Large (9x9m)", "Custom"],
    },
    { name: "password", label: "Password", type: "password" },
  ],
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 8;

function getPasswordStrength(password) {
  if (!password) return { level: 0, label: "", color: "" };
  let strength = 0;
  if (password.length >= PASSWORD_MIN_LENGTH) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z0-9]/.test(password)) strength++;
  const levels = [
    { level: 0, label: "", color: "" },
    { level: 1, label: "Weak", color: "#ff4757" },
    { level: 2, label: "Fair", color: "#ffa502" },
    { level: 3, label: "Good", color: "#1e90ff" },
    { level: 4, label: "Strong", color: "#2ed573" },
  ];
  return levels[strength];
}

function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      window.atob(base64).split("").map((c) =>
        "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)
      ).join("")
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    return null;
  }
}

export default function SignUpPage() {
  const [role, setRole] = useState("attendee");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [popup, setPopup] = useState({ show: false, message: "", type: "success" });

  const [showGoogleModal, setShowGoogleModal] = useState(false);
  const [googleEmail, setGoogleEmail] = useState("");
  const [googlePassword, setGooglePassword] = useState("");
  const [googleName, setGoogleName] = useState("");

  const cardRef = useRef(null);
  const fieldsRef = useRef(null);
  const googleBtnRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    setFormData({});
    setErrors({});
  }, [role]);

  // Google SDK Load
  useEffect(() => {
    if (document.getElementById("google-gsi-script")) {
      initializeGoogle();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.id = "google-gsi-script";
    script.async = true;
    script.defer = true;
    document.head.appendChild(script);
    script.onload = () => initializeGoogle();
  }, []);

  const initializeGoogle = () => {
    if (!window.google || !googleBtnRef.current) return;
    window.google.accounts.id.initialize({
      client_id: "775344079238-th9q4neojs30gg5mdo4i3ps8a89llotg.apps.googleusercontent.com",
      callback: handleGoogleResponse,
    });
    window.google.accounts.id.renderButton(googleBtnRef.current, {
      theme: "outline",
      size: "large",
      text: "signup_with",
      shape: "rectangular",
      width: "380",
      logo_alignment: "left",
    });
  };

  const handleGoogleResponse = (response) => {
    const userObject = parseJwt(response.credential);
    if (userObject) {
      setGoogleEmail(userObject.email);
      setGoogleName(userObject.name);
      setShowGoogleModal(true);
    }
  };

  useEffect(() => {
    if (!fieldsRef.current) return;
    gsap.killTweensOf(fieldsRef.current.children);
    gsap.fromTo(
      fieldsRef.current.children,
      { opacity: 0, y: 15, scale: 0.98 },
      { opacity: 1, y: 0, scale: 1, stagger: 0.05, duration: 0.4, ease: "power3.out" }
    );
  }, [role]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  };

  const showNotification = (msg, type = "success") => {
    setPopup({ show: true, message: msg, type });
    setTimeout(() => setPopup({ show: false, message: "", type: "success" }), 3000);
  };

  const validateForm = () => {
    const newErrors = {};
    if (formData.email && !EMAIL_REGEX.test(formData.email))
      newErrors.email = "Please enter a valid email address";
    if (formData.password && formData.password.length < PASSWORD_MIN_LENGTH)
      newErrors.password = `Password must be at least ${PASSWORD_MIN_LENGTH} characters`;
    ROLE_FIELDS[role].forEach((field) => {
      if (!formData[field.name] || formData[field.name].trim() === "")
        newErrors[field.name] = `${field.label} is required`;
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      showNotification("Please fix the validation errors", "error");
      return;
    }
    setIsSubmitting(true);
    try {
      const payload = { 
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: role,
        company: formData.company,
        title: formData.title,
        contact: formData.contact,
        boothSize: formData.boothSize
      };
      
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok) {
        showNotification("Account Created Successfully! 🎉", "success");
        setFormData({});
        setTimeout(() => navigate("/SignInPage"), 1500);
      } else {
        throw new Error(data.error || data.message || "Registration failed");
      }
    } catch (err) {
      showNotification(err.message || "Server connection failed", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGooglePasswordSubmit = async () => {
    if (!googlePassword || googlePassword.length < PASSWORD_MIN_LENGTH) {
      showNotification(`Password must be at least ${PASSWORD_MIN_LENGTH} characters.`, "error");
      return;
    }
    setIsSubmitting(true);
    setShowGoogleModal(false);
    try {
      const payload = {
        fullName: googleName,
        email: googleEmail,
        password: googlePassword,
        role: "attendee",
        company: "Google User",
        title: "Member",
      };
      const response = await fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok) {
        showNotification("Google Account Registered Successfully! 🎉", "success");
        setTimeout(() => navigate("/SignInPage"), 1500);
      } else {
        throw new Error(data.error || data.message || "Google registration failed");
      }
    } catch (err) {
      showNotification(err.message || "Server connection failed", "error");
    } finally {
      setIsSubmitting(false);
      setGooglePassword("");
    }
  };

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    cardRef.current.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    cardRef.current.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  const activeIndex = ROLE_TABS.findIndex((tab) => tab.key === role);
  const passwordStrength = getPasswordStrength(formData.password);
  const googlePwStrength = getPasswordStrength(googlePassword);

  return (
    <div className="signup-page-wrapper">
      {popup.show && (
        <div className={`signup-toast-popup ${popup.type === "error" ? "error" : ""}`}>
          <span className="toast-icon">{popup.type === "error" ? "⚠️" : "✅"}</span>
          {popup.message}
        </div>
      )}

      {/* ===================== PREMIUM GOOGLE PASSWORD MODAL ===================== */}
      {showGoogleModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0, 0, 0, 0.75)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            padding: "20px",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "440px",
              background: "linear-gradient(145deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "24px",
              padding: "40px 36px 36px",
              boxShadow:
                "0 25px 50px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05), inset 0 1px 0 rgba(255,255,255,0.1)",
              animation: "modalSlideIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          >
            {/* Glow Effect Top */}
            <div
              style={{
                position: "absolute",
                top: "-60px",
                left: "50%",
                transform: "translateX(-50%)",
                width: "180px",
                height: "180px",
                background: "radial-gradient(circle, rgba(255,75,110,0.3) 0%, transparent 70%)",
                pointerEvents: "none",
                borderRadius: "50%",
              }}
            />

            {/* Google Logo + Title */}
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "56px",
                  height: "56px",
                  background: "rgba(255,255,255,0.07)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "16px",
                  marginBottom: "16px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <svg viewBox="0 0 24 24" width="28" height="28">
                  <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.19v3.15C3.17 21.32 7.28 24 12 24z"/>
                  <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.19C.43 8.1 0 9.81 0 11.6s.43 3.5 1.19 5.02l4.09-2.35z"/>
                  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.28 0 3.17 2.68 1.19 6.58l4.09 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                </svg>
              </div>
              <h3
                style={{
                  color: "#ffffff",
                  fontSize: "22px",
                  fontWeight: "700",
                  margin: "0 0 6px",
                  letterSpacing: "-0.3px",
                }}
              >
                Almost There! 🚀
              </h3>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: "14px", margin: 0 }}>
                Set a password to secure your account
              </p>
            </div>

            {/* User Info Card */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: "14px",
                padding: "14px 18px",
                marginBottom: "24px",
              }}
            >
              {/* Avatar Circle */}
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #ff4b6e, #ff8c42)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "18px",
                  fontWeight: "700",
                  color: "#fff",
                  flexShrink: 0,
                  boxShadow: "0 4px 15px rgba(255,75,110,0.4)",
                }}
              >
                {googleName?.charAt(0).toUpperCase()}
              </div>
              <div style={{ overflow: "hidden" }}>
                <p
                  style={{
                    color: "#ffffff",
                    fontWeight: "600",
                    fontSize: "15px",
                    margin: "0 0 2px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {googleName}
                </p>
                <p
                  style={{
                    color: "rgba(255,255,255,0.45)",
                    fontSize: "13px",
                    margin: 0,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {googleEmail}
                </p>
              </div>
              {/* Verified Badge */}
              <div
                style={{
                  marginLeft: "auto",
                  background: "rgba(46, 213, 115, 0.15)",
                  border: "1px solid rgba(46, 213, 115, 0.3)",
                  borderRadius: "20px",
                  padding: "4px 10px",
                  fontSize: "11px",
                  color: "#2ed573",
                  fontWeight: "600",
                  flexShrink: 0,
                }}
              >
                ✓ Google
              </div>
            </div>

            {/* Password Input */}
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  color: "rgba(255,255,255,0.6)",
                  fontSize: "12px",
                  fontWeight: "600",
                  letterSpacing: "0.8px",
                  textTransform: "uppercase",
                  marginBottom: "10px",
                }}
              >
                Create Password
              </label>
              <input
                type="password"
                placeholder="Min 8 characters"
                value={googlePassword}
                onChange={(e) => setGooglePassword(e.target.value)}
                autoFocus
                onKeyDown={(e) => { if (e.key === "Enter") handleGooglePasswordSubmit(); }}
                style={{
                  width: "100%",
                  padding: "14px 18px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "12px",
                  color: "#ffffff",
                  fontSize: "15px",
                  outline: "none",
                  boxSizing: "border-box",
                  transition: "border-color 0.2s ease",
                  fontFamily: "inherit",
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "rgba(255,75,110,0.6)";
                  e.target.style.background = "rgba(255,255,255,0.09)";
                  e.target.style.boxShadow = "0 0 0 3px rgba(255,75,110,0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255,255,255,0.12)";
                  e.target.style.background = "rgba(255,255,255,0.06)";
                  e.target.style.boxShadow = "none";
                }}
              />
            </div>

            {/* Password Strength Bars */}
            {googlePassword && (
              <div style={{ marginBottom: "24px" }}>
                <div style={{ display: "flex", gap: "6px", marginBottom: "6px" }}>
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: "4px",
                        borderRadius: "4px",
                        background:
                          i <= googlePwStrength.level
                            ? googlePwStrength.color
                            : "rgba(255,255,255,0.1)",
                        transition: "background 0.3s ease",
                      }}
                    />
                  ))}
                </div>
                <p
                  style={{
                    color: googlePwStrength.color || "rgba(255,255,255,0.4)",
                    fontSize: "12px",
                    margin: 0,
                    fontWeight: "600",
                  }}
                >
                  {googlePwStrength.label
                    ? `${googlePwStrength.label} password`
                    : ""}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div style={{ display: "flex", gap: "12px" }}>
              <button
                type="button"
                onClick={() => { setShowGoogleModal(false); setGooglePassword(""); }}
                style={{
                  flex: 1,
                  padding: "13px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "12px",
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "14px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  fontFamily: "inherit",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "rgba(255,255,255,0.1)";
                  e.target.style.color = "#fff";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "rgba(255,255,255,0.06)";
                  e.target.style.color = "rgba(255,255,255,0.7)";
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleGooglePasswordSubmit}
                disabled={isSubmitting}
                style={{
                  flex: 2,
                  padding: "13px",
                  background: "linear-gradient(135deg, #ff4b6e 0%, #ff8c42 100%)",
                  border: "none",
                  borderRadius: "12px",
                  color: "#ffffff",
                  fontSize: "14px",
                  fontWeight: "700",
                  cursor: isSubmitting ? "not-allowed" : "pointer",
                  opacity: isSubmitting ? 0.7 : 1,
                  transition: "all 0.2s ease",
                  fontFamily: "inherit",
                  letterSpacing: "0.3px",
                  boxShadow: "0 4px 20px rgba(255,75,110,0.35)",
                }}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.target.style.transform = "translateY(-1px)";
                    e.target.style.boxShadow = "0 8px 25px rgba(255,75,110,0.5)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 4px 20px rgba(255,75,110,0.35)";
                }}
              >
                {isSubmitting ? "Creating Account..." : "Complete Sign Up →"}
              </button>
            </div>

            {/* Security Note */}
            <p
              style={{
                textAlign: "center",
                color: "rgba(255,255,255,0.25)",
                fontSize: "12px",
                marginTop: "20px",
                marginBottom: 0,
              }}
            >
              🔒 Your password is encrypted & never shared
            </p>
          </div>
        </div>
      )}

      {/* ========================= MAIN CARD ========================= */}
      <div ref={cardRef} className="signup-container-card" onMouseMove={handleMouseMove}>
        <div className="signup-card-sheen" />

        <div className="signup-split-layout">
          <InfoPanel
            heading={<>Join <span>50,000+</span> Innovators</>}
            text="Become part of the most immersive exhibition ecosystem. Connect, discover, and build global opportunities."
            stats={[
              { label: "Visitors", value: "250K+" },
              { label: "Exhibitors", value: "1.8K+" },
              { label: "Countries", value: "75+" },
            ]}
          />

          <div className="signup-form-workspace">
            <p className="signup-eyebrow">Join The Platform</p>
            <h2 className="signup-title">Create Account</h2>
            <p className="signup-subtitle">Select your system role to get started</p>

            {/* Official Google Button */}
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                marginBottom: "20px",
                minHeight: "44px",
              }}
            >
              <div ref={googleBtnRef} />
            </div>

            <div className="signup-divider" style={{ marginBottom: "20px" }}>
              <span>or register with email</span>
            </div>

            <div className="signup-role-tabs">
              <div
                className="signup-tab-indicator"
                style={{ transform: `translateX(${activeIndex * 100}%)` }}
              />
              {ROLE_TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  className={`signup-role-tab ${role === tab.key ? "active" : ""}`}
                  onClick={() => setRole(tab.key)}
                  disabled={isSubmitting}
                >
                  <span className="signup-tab-icon">{tab.icon}</span> {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="signup-actual-form" noValidate>
              <div ref={fieldsRef} className="signup-fields-stack">
                {ROLE_FIELDS[role].map((field) => (
                  <Field
                    key={field.name}
                    name={field.name}
                    label={field.label}
                    type={field.type}
                    options={field.options}
                    value={formData[field.name]}
                    onChange={handleInputChange}
                    error={errors[field.name]}
                    showPasswordStrength={field.type === "password"}
                    passwordStrength={passwordStrength}
                  />
                ))}
              </div>

              <label className="signup-checkbox-terms">
                <input type="checkbox" required disabled={isSubmitting} />
                <span>I agree to the Terms & Privacy Policy</span>
              </label>

              <button type="submit" className="signup-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <span className="signup-spinner"></span>
                    Creating Account...
                  </>
                ) : (
                  "Create Account →"
                )}
              </button>
            </form>

            <p className="signup-footer-redirect">
              Already a member?{" "}
              <Link to="/SignInPage" className="signup-redirect-link">
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </div>

      {/* Modal Animation Keyframe */}
      <style>{`
        @keyframes modalSlideIn {
          from {
            opacity: 0;
            transform: scale(0.85) translateY(30px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

/* ==========================================================================
    SUB-COMPONENT: DYNAMIC INPUT FIELD
========================================================================== */
function Field({ name, label, type, options, value, onChange, error, showPasswordStrength, passwordStrength }) {
  if (type === "select") {
    return (
      <div className={`signup-field-container select-type ${error ? "has-field-error" : ""}`}>
        <label className="signup-select-label">{label}</label>
        <div className="signup-select-wrapper">
          <select name={name} value={value || ""} onChange={onChange} required>
            <option value="" disabled>Select {label}</option>
            {options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>
        {error && <div className="signup-validation-err">{error}</div>}
      </div>
    );
  }

  return (
    <div className={`signup-field-container ${error ? "has-field-error" : ""}`}>
      <input
        type={type}
        name={name}
        placeholder=" "
        value={value || ""}
        onChange={onChange}
        required
      />
      <label className="signup-floating-label">{label}</label>
      {error && <div className="signup-validation-err">{error}</div>}
      {showPasswordStrength && value && passwordStrength.level > 0 && (
        <div className="signup-strength-indicator" style={{ "--strength-color": passwordStrength.color }}>
          <div className="signup-strength-bars">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`signup-strength-bar ${i <= passwordStrength.level ? "filled" : ""}`}
              />
            ))}
          </div>
          <div className="signup-strength-label">{passwordStrength.label}</div>
        </div>
      )}
    </div>
  );
}

/* ==========================================================================
    SUB-COMPONENT: INFO PANEL
========================================================================== */
function InfoPanel({ heading, text, stats }) {
  return (
    <div className="signup-info-column">
      <div className="signup-grid-blueprint" />
      {[...Array(10)].map((_, i) => (
        <span
          key={i}
          className="signup-particle-node"
          style={{
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${4 + Math.random() * 3}s`,
          }}
        />
      ))}
      <div className="signup-orbit-atmosphere">
        <div className="signup-orbit-ring ring-primary" />
        <div className="signup-orbit-ring ring-secondary" />
        <div className="signup-orbit-ring ring-tertiary" />
        <div className="signup-orbit-core-glow" />
      </div>
      <p className="signup-brand-logo">EVENT<span>SPHERE</span></p>
      <h3 className="signup-info-title">{heading}</h3>
      <p className="signup-info-desc">{text}</p>
      {stats && (
        <div className="signup-stats-row">
          {stats.map((stat) => (
            <div key={stat.label} className="signup-stat-metric">
              <strong className="signup-stat-val">{stat.value}</strong>
              <span className="signup-stat-lbl">{stat.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}