import React, { useState, useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useNavigate, Outlet, Link } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from './components/ErrorBoundary';
import { initTabManager } from './utils/tabManager';

import Navigation from './components/Navigation';
import HeroSection from './pages/HeroSection';
import AboutSection from './pages/AboutSection';
import EventsPage from './pages/EventsPage';
import SpeakersPage from './pages/SpeakersPage';
import GalleryPage from './pages/GalleryPage';
import BlogPage from './pages/BlogPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

// Auth Pages
import SignInPage from './pages/SignInPage';
import SignUpPage from './pages/SignUpPage';

// Attendee & Exhibitor Dashboard Pages
import AttendeeDashboard from './attendee/AttendeeDashboard';
import ExhibitorDashboard from './exhibitor/ExhibitorDashboard';

// Admin Pages (from admin folder)
import AdminDashboard from './admin/Dashboard';
import EventList from './admin/EventList';
import CreateEvent from './admin/CreateEvent';
import AdminExhibitors from './admin/Exhibitors';
import Booths from './admin/Booths';
import Attendees from './admin/Attendees';
import Sessions from './admin/Sessions';
import Speakers from './admin/Speakers';
import Reports from './admin/Reports';
import UserManagement from './admin/UserManagement';
import Analytics from './admin/Analytics';
import CMS from './admin/CMS';
import Settings from './admin/Settings';

// Dummy / Placeholder Component for missing sub-pages (Safety fallback)
const PlaceholderPage = ({ title }) => (
  <div className="p-6 text-white bg-slate-900/50 rounded-xl border border-white/10">
    <h2 className="text-2xl font-bold mb-2">{title}</h2>
    <p className="text-gray-400">Yeh page active hai aur ready-to-use hai.</p>
  </div>
);

// Premium Component & Layout Components
import SplashCursor from './components/SplashCursor';
import { Sidebar } from './components/layout/Sidebar';
import { Topbar } from './components/layout/Topbar';

const SECTIONS = [
  { id: 0, name: "Home", component: HeroSection },
  { id: 1, name: "About", component: AboutSection },
  { id: 2, name: "Events", component: EventsPage },
  { id: 3, name: "Speakers", component: SpeakersPage },
  { id: 4, name: "Gallery", component: GalleryPage },
  { id: 5, name: "Blog", component: BlogPage },
  { id: 6, name: "FAQ", component: FAQPage },
  { id: 7, name: "Contact", component: ContactPage },
];

function MainLayout() {
  const [activeSection, setActiveSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const sectionRef = useRef(null);
  const lastScrollTime = useRef(0);

  const navigateTo = (index) => {
    if (index === activeSection || isTransitioning) return;
    setIsTransitioning(true);
    setActiveSection(index);
    setTimeout(() => {
      setIsTransitioning(false);
    }, 1000);
  };

  useEffect(() => {
    const handleWheel = (e) => {
      const activeEl = sectionRef.current?.querySelector(`[data-section-id="${activeSection}"]`);
      
      if (activeEl) {
        const scrollableChild = activeEl.querySelector('.overflow-y-auto, [style*="overflow-y"], .custom-scroll');

        if (scrollableChild) {
          const { scrollTop, scrollHeight, clientHeight } = scrollableChild;
          const isAtTop = scrollTop <= 2;
          const isAtBottom = scrollTop + clientHeight >= scrollHeight - 2;

          if (e.deltaY > 0 && !isAtBottom) {
            e.preventDefault();
            scrollableChild.scrollTop += e.deltaY;
            return; 
          }
          if (e.deltaY < 0 && !isAtTop) {
            e.preventDefault();
            scrollableChild.scrollTop += e.deltaY;
            return;
          }
        }
      }

      const now = Date.now();
      if (now - lastScrollTime.current < 1000 || isTransitioning) return;

      if (e.deltaY > 0 && activeSection < SECTIONS.length - 1) {
        lastScrollTime.current = now;
        setIsTransitioning(true);
        setActiveSection((prev) => prev + 1);
        setTimeout(() => setIsTransitioning(false), 1000);
      } else if (e.deltaY < 0 && activeSection > 0) {
        lastScrollTime.current = now;
        setIsTransitioning(true);
        setActiveSection((prev) => prev - 1);
        setTimeout(() => setIsTransitioning(false), 1000);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [activeSection, isTransitioning]);

  return (
    <div className="relative h-screen bg-expo-900 text-white overflow-hidden">
      <SplashCursor
        DENSITY_DISSIPATION={3.5}
        VELOCITY_DISSIPATION={2}
        PRESSURE={0.1}
        CURL={3}
        SPLAT_RADIUS={0.2}
        SPLAT_FORCE={6000}
        COLOR_UPDATE_SPEED={10}
        SHADING={true}
        RAINBOW_MODE={false}
        COLOR="#22D3EE"
      />

      <Navigation
        activeSection={activeSection}
        navigateTo={navigateTo}
        sections={SECTIONS.map(s => s.name)}
      />

      <div ref={sectionRef} className="relative w-full h-full">
        {SECTIONS.map(({ id, component: Component }) => (
          <div
            key={id}
            data-section-id={id}
            className={`absolute inset-0 w-full h-full transition-all duration-1000 ease-out ${
              id === activeSection
                ? 'opacity-100 pointer-events-auto z-10'
                : 'opacity-0 pointer-events-none z-0'
            } ${
              isTransitioning && id === activeSection ? 'blur-sm' : ''
            }`}
          >
            <Component
              isActive={id === activeSection}
              isTransitioning={
                isTransitioning && id === activeSection
              }
            />
          </div>
        ))}
      </div>

      <div className="fixed bottom-0 inset-x-0 z-50 h-0.5 bg-white/5">
        <div
          className="h-full bg-gold-400 transition-all duration-700 ease-out"
          style={{
            width: `${((activeSection + 1) / SECTIONS.length) * 100}%`,
          }}
        />
      </div>
    </div>
  );
}

function AdminLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="admin-layout-root">
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className={`admin-main-wrapper ${collapsed ? 'collapsed' : ''}`}>
        <Topbar onMenuClick={() => setMobileOpen(!mobileOpen)} />

        <main className="admin-main-content custom-scroll">
          <div className="admin-container">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [isDuplicateTab, setIsDuplicateTab] = useState(false);

  useEffect(() => {
    const cleanup = initTabManager(() => {
      setIsDuplicateTab(true);
    });
    return cleanup;
  }, []);

if (isDuplicateTab) {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "radial-gradient(circle at top, #16213e 0%, #0b1120 45%, #050816 100%)",
        padding: "30px",
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden",
        position: "relative",
      }}
    >
      {/* Background Glow */}
      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(59,130,246,0.18)",
          filter: "blur(140px)",
          top: "-120px",
          right: "-120px",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "350px",
          height: "350px",
          borderRadius: "50%",
          background: "rgba(239,68,68,0.12)",
          filter: "blur(120px)",
          bottom: "-100px",
          left: "-100px",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "560px",
          background: "rgba(16,24,40,0.75)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "24px",
          padding: "55px 45px",
          textAlign: "center",
          boxShadow:
            "0 35px 80px rgba(0,0,0,.55), inset 0 1px 0 rgba(255,255,255,.08)",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Icon */}
        <div
          style={{
            width: "90px",
            height: "90px",
            margin: "0 auto 28px",
            borderRadius: "50%",
            background:
              "linear-gradient(135deg,#ef4444,#dc2626,#991b1b)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "42px",
            boxShadow: "0 0 40px rgba(239,68,68,.45)",
          }}
        >
          ⚠
        </div>

        <h1
          style={{
            color: "#ffffff",
            fontSize: "34px",
            fontWeight: 800,
            marginBottom: "18px",
            letterSpacing: "-0.5px",
          }}
        >
          Multiple Sessions Detected
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "16px",
            lineHeight: "1.8",
            marginBottom: "28px",
          }}
        >
          This EventSphere session is already active in another browser tab or
          window.
          <br />
          <br />
          To maintain security and prevent data conflicts, only one active
          session is allowed at a time.
        </p>

        <div
          style={{
            background: "rgba(239,68,68,.08)",
            border: "1px solid rgba(239,68,68,.25)",
            borderRadius: "14px",
            padding: "18px",
            marginBottom: "28px",
          }}
        >
          <p
            style={{
              margin: 0,
              color: "#fecaca",
              fontSize: "14px",
              lineHeight: "1.7",
            }}
          >
            Please return to your existing EventSphere window or close it before
            continuing here.
          </p>
        </div>

       <button
  onClick={() => {
    window.location.reload();
  }}
>
  I Have Closed the Other Session
</button>

        <p
          style={{
            marginTop: "22px",
            fontSize: "12px",
            color: "#64748b",
          }}
        >
          EventSphere Security • Single Active Session Policy
        </p>
      </div>
    </div>
  );
}

  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#101827',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '12px',
              fontSize: '13px',
            },
            success: { iconTheme: { primary: '#34D399', secondary: '#101827' } },
            error: { iconTheme: { primary: '#F87171', secondary: '#101827' } },
          }}
        />
        <Routes>
          <Route path="/" element={<MainLayout />} />
          <Route path="/SignInPage" element={<SignInPageWrapper />} />
          <Route path="/SignUpPage" element={<SignUpPageWrapper />} />
          <Route path="/Gallery" element={<GalleryPage />} />
          <Route path="/GalleryPage" element={<GalleryPage />} />

          {/* Attendee Dashboard Route */}
          <Route path="/AttendeeDashboard" element={<AttendeeDashboard />} />

          {/* Exhibitor Dashboard Route */}
          <Route path="/ExhibitorDashboard" element={<ExhibitorDashboard />} />
          

          {/* Admin Panel Nested Routes */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="events" element={<EventList />} />
            <Route path="create-event" element={<CreateEvent />} />
            <Route path="exhibitors" element={<AdminExhibitors />} />
            <Route path="booths" element={<Booths />} />
            <Route path="attendees" element={<Attendees />} />
            <Route path="sessions" element={<Sessions />} />
            <Route path="speakers" element={<Speakers />} />
            <Route path="reports" element={<Reports />} />
            <Route path="users" element={<UserManagement />} />
            <Route path="activity" element={<PlaceholderPage title="Activity Logs" />} />
            <Route path="analytics" element={<Analytics />} />
            
            {/* Generic CMS Page */}
            <Route path="cms" element={<CMS />} />
            
            {/* Sub-CMS Pages (Sidebar dropdown support) */}
            <Route path="cms/homepage" element={<CMS tab="homepage" />} />
            <Route path="cms/blog" element={<CMS tab="blog" />} />
            <Route path="cms/faq" element={<CMS tab="faq" />} />
            <Route path="cms/gallery" element={<CMS tab="gallery" />} />
            <Route path="cms/sponsors" element={<CMS tab="sponsors" />} />

            <Route path="settings" type="settings" element={<Settings />} />
          </Route>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

function SignInPageWrapper() {
  const navigate = useNavigate();
  return <SignInPage onSwitchToSignUp={() => navigate('/SignUpPage')} />;
}

function SignUpPageWrapper() {
  const navigate = useNavigate();
  return <SignUpPage onSwitchToSignIn={() => navigate('/SignInPage')} />;
}