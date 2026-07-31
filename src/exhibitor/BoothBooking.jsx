import React, { useState } from "react";
import { 
  Map, 
  CheckSquare, 
  BookmarkCheck, 
  CreditCard, 
  LayoutGrid, 
  Box, 
  Rotate3D 
} from "lucide-react";
import "./BoothBooking.css";

export default function BoothBooking() {
  const [activeStep, setActiveStep] = useState("FloorPlan");
  const [selectedBooth, setSelectedBooth] = useState("Booth #104 (Hall A)");
  
  // 3D Model State for interactive booth preview
  const [selectedModel, setSelectedModel] = useState({
    name: "Standard Shell Scheme (3x3m)",
    type: "Standard",
    price: "$1,250.00",
    description: "Includes modular walls, fascia board, spotlights, and power socket."
  });

  const boothModels = [
    {
      id: "std-3x3",
      name: "Standard Shell Scheme (3x3m)",
      type: "Standard",
      price: "$1,250.00",
      description: "Includes modular walls, fascia board, spotlights, and power socket."
    },
    {
      id: "prem-corner",
      name: "Premium Corner Booth (4x3m)",
      type: "Premium",
      price: "$1,850.00",
      description: "Dual open frontage, maximum footfall visibility, enhanced lighting truss."
    },
    {
      id: "island-deluxe",
      name: "Deluxe Island Booth (6x4m)",
      type: "Island",
      price: "$3,400.00",
      description: "Open 4-side access, hanging banner rig structure, luxury lounge setup."
    }
  ];

  const renderContentByStep = () => {
    switch (activeStep) {
      case "FloorPlan":
        return (
          <div className="booth-content-card">
            <div>
              <h3 className="content-inner-title">Interactive Hall Floor Plan & 3D Preview</h3>
              <p className="content-inner-desc">Inspect hall layout and explore immersive 3D booth structures.</p>
            </div>
            
            {/* 3D Model Interactive Stage Preview */}
            <div className="model-stage-container">
              <div className="model-badge-overlay flex items-center gap-1.5">
                <Rotate3D className="w-3.5 h-3.5 text-cyan-400 animate-spin" /> 
                3D View: {selectedModel.name}
              </div>

              {/* Simulated 3D Graphic */}
              <div className="booth-3d-graphic">
                <div className="cube-wall wall-back"></div>
                <div className="cube-wall wall-left"></div>
                <div className="cube-wall wall-floor"></div>
                <div className="booth-holo-glow"></div>
              </div>

              <div className="absolute bottom-3 text-center text-xs text-slate-300 bg-slate-900/80 px-4 py-1.5 rounded-lg border border-white/10">
                {selectedModel.description} • <strong className="text-cyan-400">{selectedModel.price}</strong>
              </div>
            </div>

            {/* Model Selector Cards */}
            <div className="space-y-2">
              <label className="text-xs text-slate-400 font-medium">Select 3D Model Blueprint to Preview</label>
              <div className="model-selector-grid">
                {boothModels.map((model) => (
                  <div 
                    key={model.id}
                    onClick={() => setSelectedModel(model)}
                    className={`model-card-option ${selectedModel.id === model.id ? "active" : ""}`}
                  >
                    <h6>{model.name}</h6>
                    <span>{model.price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="floor-grid pt-2">
              <div className="floor-booth-box available">
                <h5>Booth 101</h5>
                <span className="text-emerald-400">Available</span>
              </div>
              <div className="floor-booth-box booked">
                <h5>Booth 102</h5>
                <span className="text-slate-500">Booked</span>
              </div>
              <div className="floor-booth-box available">
                <h5>Booth 103</h5>
                <span className="text-emerald-400">Available</span>
              </div>
              <div className="floor-booth-box available">
                <h5>Booth 104</h5>
                <span className="text-cyan-400 font-medium">Selected</span>
              </div>
            </div>

            <div className="pt-2">
              <button onClick={() => setActiveStep("SelectBooth")} className="booth-action-btn">
                Proceed to Select Booth
              </button>
            </div>
          </div>
        );

      case "SelectBooth":
        return (
          <div className="booth-content-card">
            <div>
              <h3 className="content-inner-title">Select Your Preferred Booth</h3>
              <p className="content-inner-desc">Choose your exact spot and attach your selected 3D model configuration.</p>
            </div>

            <div className="space-y-3">
              <label className="text-xs text-slate-400 block font-medium">Available Booth Options</label>
              <select 
                value={selectedBooth} 
                onChange={(e) => setSelectedBooth(e.target.value)}
                className="booth-input"
              >
                <option value="Booth #101 (Hall A)" className="bg-slate-900">Booth #101 - Standard (Hall A)</option>
                <option value="Booth #103 (Hall A)" className="bg-slate-900">Booth #103 - Premium Corner (Hall A)</option>
                <option value="Booth #104 (Hall A)" className="bg-slate-900">Booth #104 - Standard (Hall A)</option>
                <option value="Booth #202 (Hall B)" className="bg-slate-900">Booth #202 - Island Booth (Hall B)</option>
              </select>
            </div>

            <div className="pt-2">
              <button onClick={() => setActiveStep("ReserveBooth")} className="booth-action-btn">
                Confirm Selection & Reserve
              </button>
            </div>
          </div>
        );

      case "ReserveBooth":
        return (
          <div className="booth-content-card">
            <div>
              <h3 className="content-inner-title">Reserve Booth Summary</h3>
              <p className="content-inner-desc">Review your reservation details and chosen 3D structure before payment.</p>
            </div>

            <div className="bg-slate-900/50 border border-white/10 rounded-xl p-4 space-y-2 text-sm text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-400">Selected Spot:</span>
                <span className="font-semibold text-white">{selectedBooth}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">3D Booth Model:</span>
                <span className="text-white">{selectedModel.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Duration:</span>
                <span className="text-white">3 Days Event Pass</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2 font-bold">
                <span className="text-cyan-400">Total Payable:</span>
                <span className="text-cyan-400">{selectedModel.price}</span>
              </div>
            </div>

            <div className="pt-2">
              <button onClick={() => setActiveStep("Payment")} className="booth-action-btn">
                Proceed to Payment Gateway
              </button>
            </div>
          </div>
        );

      case "Payment":
        return (
          <div className="booth-content-card">
            <div>
              <h3 className="content-inner-title">Secure Payment Gateway</h3>
              <p className="content-inner-desc">Complete your transaction to secure your booth reservation instantly.</p>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Cardholder Name</label>
                <input type="text" placeholder="Hamza Qamar" className="booth-input" />
              </div>
              <div>
                <label className="text-xs text-slate-400 block mb-1">Card Number</label>
                <input type="text" placeholder="4532 •••• •••• 8920" className="booth-input" />
              </div>
            </div>

            <div className="pt-2">
              <button onClick={() => alert("Payment Successful & Booth Reserved!")} className="booth-action-btn">
                Pay {selectedModel.price} & Confirm Booking
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div className="booth-content-card text-center py-12 text-slate-400">
            Select a step from the tree navigation.
          </div>
        );
    }
  };

  return (
    <div className="booth-container">
      
      {/* Top Header */}
      <div className="booth-header">
        <div>
          <h2>Booth Booking & 3D Model Showcase</h2>
          <p>Explore 3D interactive booths, select floor spots, and complete secure payments.</p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="booth-layout">
        
        {/* Left Tree Sidebar */}
        <div className="booth-sidebar">
          <h3>Booking Pipeline</h3>
          
          <div className="tree-node-list">
            <button 
              onClick={() => setActiveStep("FloorPlan")}
              className={`tree-node-btn ${activeStep === "FloorPlan" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <Map className="w-4 h-4 text-cyan-400" />
                <span className="node-title">View Floor Plan & 3D</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveStep("SelectBooth")}
              className={`tree-node-btn ${activeStep === "SelectBooth" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-amber-400" />
                <span className="node-title">Select Booth</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveStep("ReserveBooth")}
              className={`tree-node-btn ${activeStep === "ReserveBooth" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <BookmarkCheck className="w-4 h-4 text-emerald-400" />
                <span className="node-title">Reserve Booth</span>
              </div>
            </button>

            <button 
              onClick={() => setActiveStep("Payment")}
              className={`tree-node-btn ${activeStep === "Payment" ? "active" : ""}`}
            >
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-cyan-400" />
                <span className="node-title">Payment</span>
              </div>
            </button>
          </div>
        </div>

        {/* Right Switch-Case Content Area */}
        <div>
          {renderContentByStep()}
        </div>

      </div>
    </div>
  );
}