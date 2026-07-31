import React, { useState } from "react";
import { Building2, Search, MapPin, Package, ExternalLink, Mail, Phone, X, Navigation } from "lucide-react";
import "./CompanyDirectory.css";

export default function CompanyDirectory() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBoothFilter, setSelectedBoothFilter] = useState("all");
  const [selectedExhibitor, setSelectedExhibitor] = useState(null);

  // Mock Exhibitors Data with explicit booth details
  const [exhibitors] = useState([
    {
      id: 1,
      name: "TechCorp Global Solutions",
      category: "Artificial Intelligence & Cloud",
      hall: "Hall A",
      boothNumber: "Booth 12",
      description: "Leading enterprise AI solutions provider and cloud infrastructure specialist helping businesses scale globally.",
      products: ["AI Enterprise Suite", "Cloud Migration Toolkit", "Secure Data Pipelines"],
      email: "contact@techcorpglobal.io",
      phone: "+1 (555) 234-5678",
      website: "https://techcorpglobal.io"
    },
    {
      id: 2,
      name: "NextGen Web Architectures",
      category: "Full-Stack & DevOps",
      hall: "Hall B",
      boothNumber: "Booth 04",
      description: "Building high-performance React and Node ecosystem tools, microservices, and serverless architectures.",
      products: ["React UI Component Library", "DevOps Automation Suite", "Serverless API Gateway"],
      email: "hello@nextgenweb.dev",
      phone: "+1 (555) 890-1234",
      website: "https://nextgenweb.dev"
    },
    {
      id: 3,
      name: "CyberShield Security Systems",
      category: "Cybersecurity",
      hall: "Hall C",
      boothNumber: "Booth 22",
      description: "Advanced threat detection, zero-trust network access, and end-to-end encryption for modern web applications.",
      products: ["ZeroTrust Shield", "Threat Intelligence API", "Vulnerability Scanner"],
      email: "support@cybershield.sec",
      phone: "+1 (555) 456-7890",
      website: "https://cybershield.sec"
    }
  ]);

  // Filter Exhibitors based on Search Query and Hall Booth Filter
  const filteredExhibitors = exhibitors.filter(ex => {
    const matchesSearch = 
      ex.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ex.products.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesBooth = selectedBoothFilter === "all" || ex.hall === selectedBoothFilter;

    return matchesSearch && matchesBooth;
  });

  return (
    <div className="exhibitors-container">
      {/* Header & Search Bar */}
      <div className="exhibitors-header">
        <div>
          <h2>Exhibitor Directory & Booth Locations</h2>
          <p>Find company booths across halls, explore products, and view detailed information.</p>
        </div>

        <div className="directory-controls">
          {/* Hall Booth Filter */}
          <select 
            className="booth-filter-select"
            value={selectedBoothFilter}
            onChange={(e) => setSelectedBoothFilter(e.target.value)}
          >
            <option value="all">All Halls</option>
            <option value="Hall A">Hall A</option>
            <option value="Hall B">Hall B</option>
            <option value="Hall C">Hall C</option>
          </select>

          {/* Search Bar */}
          <div className="search-bar-wrapper">
            <Search className="w-4 h-4 text-cyan-400 search-icon" />
            <input 
              type="text" 
              placeholder="Search companies, products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="exhibitor-search-input"
            />
          </div>
        </div>
      </div>

      {/* Exhibitors Grid */}
      <div className="exhibitors-grid">
        {filteredExhibitors.length === 0 ? (
          <div className="no-exhibitors-box">
            <Building2 className="w-12 h-12 text-cyan-400 mb-3" />
            <h3>No Booths Found</h3>
            <p>No companies match your search or hall filter criteria.</p>
          </div>
        ) : (
          filteredExhibitors.map((exhibitor) => (
            <div key={exhibitor.id} className="exhibitor-card">
              <div className="exhibitor-card-top">
                <span className="category-badge">{exhibitor.category}</span>
                {/* Dedicated Booth Location Display */}
                <span className="booth-location-highlight">
                  <Navigation className="w-3.5 h-3.5 mr-1.5 text-cyan-400" /> 
                  {exhibitor.hall} • {exhibitor.boothNumber}
                </span>
              </div>

              <h3 className="exhibitor-name">{exhibitor.name}</h3>
              <p className="exhibitor-desc">{exhibitor.description}</p>

              {/* Products Preview */}
              <div className="products-preview">
                <span className="products-label">Featured Products:</span>
                <div className="products-tags">
                  {exhibitor.products.map((prod, idx) => (
                    <span key={idx} className="product-tag">
                      <Package className="w-3 h-3 mr-1 text-cyan-400" /> {prod}
                    </span>
                  ))}
                </div>
              </div>

              <div className="exhibitor-card-actions">
                <button 
                  className="details-action-btn"
                  onClick={() => setSelectedExhibitor(exhibitor)}
                >
                  View Booth & Company Details →
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Company & Booth Details Modal */}
      {selectedExhibitor && (
        <div className="exhibitor-modal-overlay" onClick={() => setSelectedExhibitor(null)}>
          <div className="exhibitor-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedExhibitor(null)}>
              <X className="w-5 h-5 text-slate-400" />
            </button>

            <div className="modal-header-section">
              <span className="category-badge mb-2 inline-block">{selectedExhibitor.category}</span>
              <h2>{selectedExhibitor.name}</h2>
              
              {/* Prominent Booth Location Box inside Modal */}
              <div className="modal-booth-box">
                <MapPin className="w-5 h-5 text-cyan-400" />
                <div>
                  <span className="modal-booth-title">Assigned Booth Location</span>
                  <p className="modal-booth-val">{selectedExhibitor.hall} — {selectedExhibitor.boothNumber}</p>
                </div>
              </div>
            </div>

            <div className="modal-body-section">
              <h4 className="section-heading">About Company</h4>
              <p className="modal-desc">{selectedExhibitor.description}</p>

              <h4 className="section-heading">Products & Services</h4>
              <div className="modal-products-list">
                {selectedExhibitor.products.map((p, i) => (
                  <div key={i} className="modal-product-item">
                    <Package className="w-4 h-4 text-cyan-400 mr-2" />
                    <span>{p}</span>
                  </div>
                ))}
              </div>

              <h4 className="section-heading">Contact Details</h4>
              <div className="modal-contact-grid">
                <div className="contact-row">
                  <Mail className="w-4 h-4 text-cyan-400 mr-2" />
                  <span>{selectedExhibitor.email}</span>
                </div>
                <div className="contact-row">
                  <Phone className="w-4 h-4 text-cyan-400 mr-2" />
                  <span>{selectedExhibitor.phone}</span>
                </div>
              </div>
            </div>

            <div className="modal-footer-actions">
              <a 
                href={selectedExhibitor.website} 
                target="_blank" 
                rel="noopener noreferrer"
                className="visit-website-btn"
              >
                Visit Official Website <ExternalLink className="w-4 h-4 ml-1.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}