import React, { useState } from "react";
import { 
  FileText, 
  Calendar, 
  Upload, 
  Building, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  AlertCircle,
  FileCheck,
  Check
} from "lucide-react";
import "./ApplyExpo.css";

export default function ApplyExpo() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    selectedEvent: "",
    documents: {
      tradeLicense: null,
      companyProfile: null,
      taxCertificate: null,
    },
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    boothPreference: "Standard (Hall A)",
  });

  const [submitted, setSubmitted] = useState(false);

  const eventsList = [
    { id: "global-tech-2026", name: "Global Tech Summit 2026", date: "Oct 12 - 14, 2026", location: "Expo Center Karachi" },
    { id: "pak-IT-expo", name: "Pakistan IT & Telecom Expo", date: "Nov 20 - 22, 2026", location: "Expo Center Lahore" },
    { id: "future-commerce", name: "Future Commerce & Fintech", date: "Dec 05 - 07, 2026", location: "Pearl Continental, Karachi" },
  ];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="apply-expo-root">
        <div className="exhibitor-card text-center py-16 px-6 max-w-xl mx-auto my-auto success-card-glow backdrop-blur-2xl">
          <div className="w-20 h-20 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-emerald-500/10 animate-bounce backdrop-blur-md">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-3 tracking-wide">Application Submitted!</h2>
          <p className="text-slate-300 text-sm mb-8 leading-relaxed">
            Aapki expo application kamyaabi ke sath submit ho gayi hai. Admin team aapke documents verify karke jald status update karegi.
          </p>
          <button
            onClick={() => { setSubmitted(false); setStep(1); }}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500/80 to-blue-600/80 hover:from-cyan-500 hover:to-blue-600 text-white font-semibold text-sm shadow-2xl shadow-cyan-500/20 hover:scale-[1.02] transition-all cursor-pointer backdrop-blur-md border border-cyan-400/30"
          >
            Submit Another Application
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="apply-expo-root relative overflow-hidden">
      
      {/* Background Decorative Glass Glow Orbs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Page Header */}
      <div className="exhibitor-card header-banner backdrop-blur-xl relative z-10">
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-1.5 drop-shadow">
          <FileText className="w-4 h-4" /> Exhibitor Portal
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-white tracking-wide">Apply for Expo</h1>
        <p className="text-slate-300 text-sm mt-1">Complete the steps below to reserve your space and register as an exhibitor.</p>
      </div>

      {/* Stepper Indicator */}
      <div className="stepper-wrapper backdrop-blur-xl relative z-10">
        {[
          { num: 1, label: "Select Event" },
          { num: 2, label: "Upload Documents" },
          { num: 3, label: "Company Details" },
          { num: 4, label: "Submit Application" },
        ].map((s) => (
          <div key={s.num} className={`step-item ${step === s.num ? "active" : step > s.num ? "completed" : ""}`}>
            <div className="step-circle backdrop-blur-md">
              {step > s.num ? <Check className="w-4 h-4 stroke-[3]" /> : s.num}
            </div>
            <span className="step-label hidden sm:inline">{s.label}</span>
          </div>
        ))}
      </div>

      {/* Step Form Content Box */}
      <div className="exhibitor-card form-content-box backdrop-blur-2xl relative z-10 shadow-2xl">
        <form onSubmit={handleSubmit}>
          
          {/* STEP 1: Select Event */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                  <Calendar className="w-5 h-5 text-cyan-400" /> Select Target Expo
                </h3>
                <p className="text-slate-400 text-xs mt-1">Choose the official expo event you wish to participate in.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {eventsList.map((ev) => (
                  <div 
                    key={ev.id}
                    onClick={() => setFormData({ ...formData, selectedEvent: ev.name })}
                    className={`event-select-card backdrop-blur-md cursor-pointer ${formData.selectedEvent === ev.name ? "selected" : ""}`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <span className="text-xs px-2.5 py-1 rounded-full bg-cyan-500/10 text-cyan-400 font-semibold border border-cyan-500/20 backdrop-blur-sm">Active</span>
                      {formData.selectedEvent === ev.name && (
                        <div className="w-6 h-6 rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-lg shadow-cyan-500/40 backdrop-blur-sm">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                        </div>
                      )}
                    </div>
                    <h4 className="font-bold text-white text-base mb-1.5">{ev.name}</h4>
                    <p className="text-cyan-400 text-xs font-semibold mb-2">{ev.date}</p>
                    <p className="text-slate-400 text-xs flex items-center gap-1">{ev.location}</p>
                  </div>
                ))}
              </div>

              {!formData.selectedEvent && (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs backdrop-blur-md">
                  <AlertCircle className="w-4 h-4 shrink-0" /> Please select an event to proceed forward.
                </div>
              )}
            </div>
          )}

          {/* STEP 2: Upload Documents */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                  <Upload className="w-5 h-5 text-cyan-400" /> Upload Verification Documents
                </h3>
                <p className="text-slate-400 text-xs mt-1">Upload required legal and corporate documents for review.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="upload-box backdrop-blur-md">
                  <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit mx-auto mb-3 backdrop-blur-sm border border-cyan-500/15">
                    <Upload className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-white block mb-1">Trade License / NTN</span>
                  <p className="text-xs text-slate-400 mb-4">PDF or Image format (Max 5MB)</p>
                  <label className="upload-btn-custom backdrop-blur-sm cursor-pointer inline-block">
                    Browse File
                    <input 
                      type="file" 
                      onChange={(e) => setFormData({ ...formData, documents: { ...formData.documents, tradeLicense: e.target.files[0] } })}
                      className="hidden" 
                    />
                  </label>
                  {formData.documents.tradeLicense && (
                    <span className="text-[11px] text-emerald-400 block mt-2 font-medium">✓ File Selected</span>
                  )}
                </div>

                <div className="upload-box backdrop-blur-md">
                  <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400 w-fit mx-auto mb-3 backdrop-blur-sm border border-purple-500/15">
                    <Upload className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-white block mb-1">Company Profile</span>
                  <p className="text-xs text-slate-400 mb-4">PDF Brochure presentation</p>
                  <label className="upload-btn-custom backdrop-blur-sm cursor-pointer inline-block">
                    Browse File
                    <input 
                      type="file" 
                      onChange={(e) => setFormData({ ...formData, documents: { ...formData.documents, companyProfile: e.target.files[0] } })}
                      className="hidden" 
                    />
                  </label>
                  {formData.documents.companyProfile && (
                    <span className="text-[11px] text-emerald-400 block mt-2 font-medium">✓ File Selected</span>
                  )}
                </div>

                <div className="upload-box backdrop-blur-md">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 w-fit mx-auto mb-3 backdrop-blur-sm border border-emerald-500/15">
                    <Upload className="w-6 h-6" />
                  </div>
                  <span className="text-sm font-semibold text-white block mb-1">Tax Clearance Cert.</span>
                  <p className="text-xs text-slate-400 mb-4">Valid 2026 Fiscal Year</p>
                  <label className="upload-btn-custom backdrop-blur-sm cursor-pointer inline-block">
                    Browse File
                    <input 
                      type="file" 
                      onChange={(e) => setFormData({ ...formData, documents: { ...formData.documents, taxCertificate: e.target.files[0] } })}
                      className="hidden" 
                    />
                  </label>
                  {formData.documents.taxCertificate && (
                    <span className="text-[11px] text-emerald-400 block mt-2 font-medium">✓ File Selected</span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Company Details */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                  <Building className="w-5 h-5 text-cyan-400" /> Company & Contact Details
                </h3>
                <p className="text-slate-400 text-xs mt-1">Provide your corporate information for event correspondence.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-2">Company Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Nexus Tech Solutions"
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    className="form-control-input backdrop-blur-md"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-2">Contact Person Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Hamza Qamar"
                    value={formData.contactPerson}
                    onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    className="form-control-input backdrop-blur-md"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-2">Official Email Address</label>
                  <input 
                    type="email" 
                    placeholder="contact@nexustech.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="form-control-input backdrop-blur-md"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-2">Phone Number</label>
                  <input 
                    type="text" 
                    placeholder="+92 300 1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="form-control-input backdrop-blur-md"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Submit Application */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-cyan-400" /> Review & Submit Application
                </h3>
                <p className="text-slate-400 text-xs mt-1">Please verify all details before final submission.</p>
              </div>

              <div className="spotlight-box space-y-4 p-6 backdrop-blur-md">
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-slate-400 text-xs font-medium">Selected Event:</span>
                  <span className="text-white font-bold text-sm">{formData.selectedEvent || "Not Selected"}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-slate-400 text-xs font-medium">Company Name:</span>
                  <span className="text-white font-bold text-sm">{formData.companyName || "Not Provided"}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-slate-400 text-xs font-medium">Contact Person:</span>
                  <span className="text-white font-bold text-sm">{formData.contactPerson || "Not Provided"}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-slate-400 text-xs font-medium">Official Email:</span>
                  <span className="text-white font-bold text-sm">{formData.email || "Not Provided"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-xs font-medium">Booth Preference:</span>
                  <span className="text-cyan-400 font-bold text-sm">{formData.boothPreference}</span>
                </div>
              </div>
            </div>
          )}

          {/* Form Navigation Action Buttons */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-white/10">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="px-6 py-2.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer shadow-lg"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
            ) : <div />}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                disabled={step === 1 && !formData.selectedEvent}
                className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/90 to-blue-600/90 hover:from-cyan-500 hover:to-blue-600 text-white font-semibold text-xs flex items-center gap-2 shadow-xl shadow-cyan-500/20 hover:scale-[1.02] transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer ml-auto backdrop-blur-md border border-cyan-400/30"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500/90 to-teal-600/90 hover:from-emerald-500 hover:to-teal-600 text-white font-semibold text-xs flex items-center gap-2 shadow-xl shadow-emerald-500/20 hover:scale-[1.02] transition-all cursor-pointer ml-auto backdrop-blur-md border border-emerald-400/30"
              >
                Submit Application <CheckCircle2 className="w-4 h-4" />
              </button>
            )}
          </div>

        </form>
      </div>

    </div>
  );
}