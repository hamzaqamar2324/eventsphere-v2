import React, { useState } from "react";
import { MapPin, Navigation, Search, Layers, Compass, ArrowRight } from "lucide-react";
import "./FloorMap.css";

export default function FloorMap() {
  const [selectedHall, setSelectedHall] = useState("Hall A");
  const [searchQuery, setSearchQuery] = useState("");
  const [navigatedBooth, setNavigatedBooth] = useState(null);

  // Mock Booths Data categorized by Halls
  const hallsData = {
    "Hall A": [
      { id: 1, name: "TechCorp Global Solutions", booth: "Booth 12", category: "AI & Cloud", status: "Open" },
      { id: 2, name: "Nexus Innovations", booth: "Booth 15", category: "Enterprise Tech", status: "Busy" },
      { id: 3, name: "Alpha Software Lab", booth: "Booth 18", category: "SaaS Solutions", status: "Open" },
    ],
    "Hall B": [
      { id: 4, name: "NextGen Web Architectures", booth: "Booth 04", category: "Full-Stack & DevOps", status: "Open" },
      { id: 5, name: "PixelCraft Design Studio", booth: "Booth 09", category: "UI/UX & Branding", status: "Open" },
    ],
    "Hall C": [
      { id: 6, name: "CyberShield Security Systems", booth: "Booth 22", category: "Cybersecurity", status: "Open" },
      { id: 7, name: "DataFlow Systems", booth: "Booth 27", category: "Big Data & Analytics", status: "Busy" },
    ]
  };

  // Filter booths based on search query across all halls or current hall
  const currentHallBooths = hallsData[selectedHall] || [];
  const filteredBooths = currentHallBooths.filter(b => 
    b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.booth.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="floor-map-container">
      {/* Header Section */}
      <div className="floor-map-header">
        <div>
          <h2>Interactive Floor Map & Navigation</h2>
          <p>Explore expo halls, locate exhibitor booths, and get turn-by-turn directions.</p>
        </div>

        {/* Hall Selector Tabs */}
        <div className="hall-tabs">
          {Object.keys(hallsData).map((hall) => (
            <button
              key={hall}
              className={`hall-tab-btn ${selectedHall === hall ? "active" : ""}`}
              onClick={() => {
                setSelectedHall(hall);
                setNavigatedBooth(null);
              }}
            >
              <Layers className="w-4 h-4 mr-1.5" /> {hall}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="floor-map-layout">
        {/* Visual Map Grid Area */}
        <div className="map-visual-section">
          <div className="map-visual-header">
            <h3><Compass className="w-5 h-5 text-cyan-400 mr-2 inline" /> {selectedHall} Layout Map</h3>
            <span className="map-status-indicator">Live Navigation Active</span>
          </div>

          <div className="map-grid-canvas">
            <div className="entrance-marker">Main Entrance ⬇</div>
            
            <div className="booths-visual-grid">
              {currentHallBooths.map((booth) => {
                const isSelected = navigatedBooth?.id === booth.id;
                return (
                  <div 
                    key={booth.id} 
                    className={`visual-booth-node ${isSelected ? "highlighted-node" : ""}`}
                    onClick={() => setNavigatedBooth(booth)}
                  >
                    <span className="node-booth-num">{booth.booth}</span>
                    <span className="node-company-name">{booth.name}</span>
                    <span className={`node-status ${booth.status.toLowerCase()}`}>{booth.status}</span>
                  </div>
                );
              })}
            </div>

            <div className="exit-marker">Emergency Exit ⬆</div>
          </div>
        </div>

        {/* Sidebar Controls (Find Booth & Navigation Directions) */}
        <div className="map-sidebar">
          {/* Find Booth Search */}
          <div className="sidebar-card">
            <h4>Find Booth in {selectedHall}</h4>
            <div className="search-bar-wrapper mt-3">
              <Search className="w-4 h-4 text-cyan-400 search-icon" />
              <input 
                type="text" 
                placeholder="Search by company or booth #..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="map-search-input"
              />
            </div>

            <div className="booth-quick-list mt-3">
              {filteredBooths.map((booth) => (
                <div 
                  key={booth.id} 
                  className={`quick-booth-item ${navigatedBooth?.id === booth.id ? "active" : ""}`}
                  onClick={() => setNavigatedBooth(booth)}
                >
                  <div>
                    <span className="qb-num">{booth.booth}</span>
                    <h5 className="qb-name">{booth.name}</h5>
                  </div>
                  <Navigation className="w-4 h-4 text-cyan-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Route Guide */}
          <div className="sidebar-card navigation-card">
            <h4><Navigation className="w-4 h-4 text-cyan-400 mr-2 inline" /> Turn-by-Turn Navigation</h4>
            {navigatedBooth ? (
              <div className="nav-directions-content mt-3">
                <div className="nav-destination-badge">
                  Target: <strong>{navigatedBooth.name} ({navigatedBooth.booth})</strong>
                </div>
                <ul className="directions-steps mt-3">
                  <li>
                    <span className="step-num">1</span> Start from Main Entrance Hallway
                  </li>
                  <li>
                    <span className="step-num">2</span> Walk straight past central lounge for 15 meters
                  </li>
                  <li>
                    <span className="step-num">3</span> Turn right towards <strong>{selectedHall}</strong> sector
                  </li>
                  <li>
                    <span className="step-num">4</span> Arrive at <strong>{navigatedBooth.booth}</strong> on your left
                  </li>
                </ul>
              </div>
            ) : (
              <p className="no-nav-selected mt-3">
                Select any booth from the map or list above to generate walking directions.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}