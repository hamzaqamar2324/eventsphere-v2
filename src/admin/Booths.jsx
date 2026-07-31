import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiGrid, FiList, FiBox, FiX, FiUploadCloud } from 'react-icons/fi';
import { Card, PageHeader, Breadcrumb, Badge, Button, SearchInput, Pagination, DataTable } from '@/components/ui';
import toast from 'react-hot-toast';
import axios from 'axios';
import './Booths.css';

export default function Booths() {
  const [view, setView] = useState('table');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [configModalOpen, setConfigModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // 3D Preview States Added
  const [previewModelUrl, setPreviewModelUrl] = useState(null);
  const [previewModalOpen, setPreviewModalOpen] = useState(false);
  
  const [publishedEvents, setPublishedEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [isLoadingEvents, setIsLoadingEvents] = useState(true);
  const [eventBoothConfigs, setEventBoothConfigs] = useState([]);

  // Enterprise Multi-Booth Generator State
  const [boothQuantity, setBoothQuantity] = useState(2);
  const [globalDefaults, setGlobalDefaults] = useState({
    hall: 'Hall A',
    zone: 'Main Exhibition Floor',
    size: '3x3',
    floor: 'Floor 1',
    currency: 'USD',
    status: 'available'
  });
  const [boothCards, setBoothCards] = useState([]);

  const selectedEventObj = publishedEvents.find(ev => (ev._id || ev.id) === selectedEventId);

  useEffect(() => {
    fetchPublishedEvents();
  }, []);

  const fetchPublishedEvents = async () => {
    setIsLoadingEvents(true);
    try {
      const res = await axios.get('http://localhost:5000/api/events'); 
      const eventsData = res.data.events || res.data.data || res.data;
      if (Array.isArray(eventsData) && eventsData.length > 0) {
        const activeEvents = eventsData.filter(ev => ev.status === 'published' || ev.isPublished === true || !ev.status);
        const finalEvents = activeEvents.length > 0 ? activeEvents : eventsData;
        setPublishedEvents(finalEvents);
        setSelectedEventId(finalEvents[0]._id || finalEvents[0].id);
      }
    } catch (err) {
      toast.error('Failed to load events from database.');
      setPublishedEvents([]);
    } finally {
      setIsLoadingEvents(false);
    }
  };

  useEffect(() => {
    if (selectedEventId) {
      fetchEventBoothConfigurations(selectedEventId);
    }
  }, [selectedEventId]);

  const fetchEventBoothConfigurations = async (eventId) => {
    try {
      const res = await axios.get(`http://localhost:5000/api/events/${eventId}/booth-configurations`);
      const configs = res.data.configurations || res.data.data || res.data;
      if (res.data.success || Array.isArray(configs)) {
        setEventBoothConfigs(Array.isArray(configs) ? configs : []);
      }
    } catch (err) {
      setEventBoothConfigs([]);
    }
  };

  // Sync Dynamic Booth Cards when Quantity changes
  useEffect(() => {
    const qty = Math.max(1, parseInt(boothQuantity) || 1);
    const updatedCards = Array.from({ length: qty }, (_, index) => {
      const existing = boothCards[index] || {};
      return {
        boothNumber: existing.boothNumber || `B-${index + 101}`,
        boothName: existing.boothName || `Standard Booth ${index + 1}`,
        boothType: existing.boothType || 'standard',
        size: existing.size || globalDefaults.size,
        floor: existing.floor || globalDefaults.floor,
        hall: existing.hall || globalDefaults.hall,
        zone: existing.zone || globalDefaults.zone,
        row: existing.row || `R${index + 1}`,
        column: existing.column || `${index + 1}`,
        status: existing.status || 'available',
        description: existing.description || 'Fully equipped exhibition booth.',
        modelFileObj: existing.modelFileObj || null,
        modelFileName: existing.modelFileName || null,
        price: existing.price ?? 500,
        currency: existing.currency || globalDefaults.currency,
        discount: existing.discount ?? 0
      };
    });
    setBoothCards(updatedCards);
  }, [boothQuantity]);

  const handleCardFieldChange = (index, field, value) => {
    const newCards = [...boothCards];
    newCards[index][field] = value;
    setBoothCards(newCards);
  };

  const handleFileChange = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const ext = file.name.split('.').pop().toLowerCase();
      if (ext !== 'glb' && ext !== 'gltf') {
        toast.error('Only .glb and .gltf 3D model files are allowed!');
        return;
      }
      const newCards = [...boothCards];
      newCards[index].modelFileObj = file;
      newCards[index].modelFileName = file.name;
      setBoothCards(newCards);
      toast.success(`3D Model "${file.name}" attached successfully!`);
    }
  };

  // Live Summary Calculations
  const totalValuation = boothCards.reduce((acc, card) => {
    const price = Number(card.price) || 0;
    const discount = Number(card.discount) || 0;
    return acc + Math.max(0, price - discount);
  }, 0);

  const onSaveEnterpriseBooths = async (e) => {
    e.preventDefault();
    if (!selectedEventId) {
      toast.error('Please select an event first!');
      return;
    }

    for (let i = 0; i < boothCards.length; i++) {
      if (!boothCards[i].boothNumber || !boothCards[i].boothName || boothCards[i].price === '') {
        toast.error(`Please complete required fields for Booth Card #${i + 1}`);
        return;
      }
    }

    setIsSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('eventId', selectedEventId);
      formData.append('totalBooths', boothCards.length);
      formData.append('totalValuation', totalValuation);

      const boothsMeta = boothCards.map((card) => ({
        boothNumber: card.boothNumber,
        boothName: card.boothName,
        boothType: card.boothType,
        size: card.size,
        floor: card.floor,
        hall: card.hall,
        zone: card.zone,
        row: card.row,
        column: card.column,
        status: card.status,
        description: card.description,
        price: Number(card.price),
        currency: card.currency,
        discount: Number(card.discount),
        modelFileName: card.modelFileName || null
      }));

      formData.append('boothsData', JSON.stringify(boothsMeta));

      boothCards.forEach((card, idx) => {
        if (card.modelFileObj) {
          formData.append(`boothModel_${idx}`, card.modelFileObj);
        }
      });

      const res = await axios.post(
        `http://localhost:5000/api/events/${selectedEventId}/enterprise-booths`, 
        formData, 
        { headers: { 'Content-Type': 'multipart/form-data' } }
      );
      
      if (res.status === 200 || res.status === 201 || res.data.success) {
        toast.success('Enterprise Booth System successfully saved to MongoDB!');
        setConfigModalOpen(false);
        fetchEventBoothConfigurations(selectedEventId);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save enterprise booth configurations');
    } finally {
      setIsSubmitting(false);
    }
  };

  const filtered = eventBoothConfigs.filter(cfg => 
    cfg.boothName?.toLowerCase().includes(search.toLowerCase()) || 
    cfg.hall?.toLowerCase().includes(search.toLowerCase()) ||
    cfg.zone?.toLowerCase().includes(search.toLowerCase())
  );

  const columns = [
    { 
      key: 'boothInfo', 
      header: 'Booth Identification', 
      render: r => (
        <div className="col-booth-id">
          <span className="booth-id-text">{r.boothName} ({r.boothNumber})</span>
          <span className="sub-text">{r.hall} • Zone: {r.zone}</span>
        </div>
      ) 
    },
    { 
      key: 'specs', 
      header: 'Dimensions & 3D Model', 
      render: r => (
        <div className="col-location">
          <span className="main-text">Size: {r.size} | Floor: {r.floor}</span>
          {r.model?.path ? (
            <button 
              type="button"
              onClick={() => {
                setPreviewModelUrl(`http://localhost:5000/${r.model.path}`);
                setPreviewModalOpen(true);
              }}
              style={{ background: 'none', border: 'none', color: 'var(--primary)', cursor: 'pointer', padding: 0, textDecoration: 'underline', fontSize: '12px', display: 'block', marginTop: '2px' }}
            >
              Preview: {r.model.originalName || r.model.fileName}
            </button>
          ) : (
            <span className="sub-text">Standard Asset</span>
          )}
        </div>
      ) 
    },
    { 
      key: 'pricing', 
      header: 'Financials', 
      render: r => (
        <div className="col-specs">
          <span className="price-text">${Number(r.price - (r.discount || 0)).toLocaleString()} {r.currency}</span>
        </div> 
      ) 
    },
    { 
      key: 'status', 
      header: 'Booth Status', 
      render: r => (
        <div className="col-model">
          <Badge tone={r.status === 'available' ? 'success' : r.status === 'booked' ? 'danger' : 'warning'}>
            {r.status?.toUpperCase()}
          </Badge>
        </div>
      ) 
    },
    {
      key: 'actions',
      header: 'Actions',
      render: () => (
        <div className="col-actions">
          <div className="action-btns-wrapper">
            <button className="btn-icon-only" title="Edit Booth"><FiEdit2 size={14} /></button>
            <button className="btn-icon-only delete" title="Delete Booth"><FiTrash2 size={14} /></button>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="booths-page-container">
      <PageHeader
        title="Enterprise Booth & 3D Architecture"
        subtitle="Manage granular booth units, Three.js 3D model asset bindings, and pricing."
        breadcrumb={<Breadcrumb items={[{ label: 'Dashboard', to: '/' }, { label: 'Enterprise Booths' }]} />}
        actions={
          <div className="booth-header-actions">
            <div className="db-events-select-wrapper">
              <span className="select-label-top">Database Event Collection</span>
              <select 
                value={selectedEventId} 
                onChange={(e) => setSelectedEventId(e.target.value)}
                disabled={isLoadingEvents}
                className="db-event-dropdown"
              >
                {isLoadingEvents ? (
                  <option value="">Loading events...</option>
                ) : publishedEvents.length === 0 ? (
                  <option value="">No events in DB</option>
                ) : (
                  publishedEvents.map((ev) => (
                    <option key={ev._id || ev.id} value={ev._id || ev.id}>
                      {ev.title || ev.name}
                    </option>
                  ))
                )}
              </select>
            </div>

            <div className="view-switcher-pill">
              <button onClick={() => setView('table')} className={`booth-view-toggle-btn ${view === 'table' ? 'active' : ''}`}>
                <FiList size={15} /> Booth List
              </button>
              <button onClick={() => setView('floor')} className={`booth-view-toggle-btn ${view === 'floor' ? 'active' : ''}`}>
                <FiGrid size={15} /> 3D Floor Layout
              </button>
            </div>

            <button type="button" onClick={() => setConfigModalOpen(true)} className="define-booth-main-btn">
              <FiPlus size={18} strokeWidth={3} /> 
              Configure Booth System
            </button>
          </div>
        }
      />

      <Card className="premium-table-container">
        {view === 'table' ? (
          <>
            <div className="booth-search-bar-wrapper">
              <SearchInput value={search} onChange={setSearch} placeholder="Search booths, halls..." style={{ maxWidth: '350px' }} />
              <span className="sub-text">Total Configured Units: {eventBoothConfigs.length}</span>
            </div>
            <div className="table-responsive-wrapper">
              <DataTable columns={columns} data={filtered} />
            </div>
            <div className="pagination-footer-wrapper">
              <Pagination page={page} totalPages={1} onPage={setPage} />
            </div>
          </>
        ) : (
          <div className="floor-preview-wrapper">
            <div className="floor-header-row">
              <h3>3D Floor Showcase</h3>
              <Badge tone="success">Three.js Engine Ready</Badge>
            </div>
            <div className="floor-map-grid">
              {eventBoothConfigs.map(cfg => (
                <div key={cfg.id || cfg._id} className="floor-booth-card">
                  <h4>{cfg.boothName} ({cfg.boothNumber})</h4>
                  <span className="sub-text">Model: {cfg.model?.originalName || 'Standard'}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </Card>

      {/* Enterprise Multi-Booth Configuration Modal */}
      {configModalOpen && (
        <div className="custom-modal-overlay" onClick={() => setConfigModalOpen(false)}>
          <div className="enterprise-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="custom-modal-header">
              <div>
                <h3>Enterprise Booth Configuration System</h3>
                <span className="sub-text">Event: <strong>{selectedEventObj ? (selectedEventObj.title || selectedEventObj.name) : 'Selected Event'}</strong></span>
              </div>
              <button className="custom-modal-close" onClick={() => setConfigModalOpen(false)}>
                <FiX size={18} />
              </button>
            </div>

            <form onSubmit={onSaveEnterpriseBooths} className="enterprise-form-container">
              
              <div className="enterprise-top-bar">
                <div className="quantity-control-box">
                  <label>Booth Quantity to Generate</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="50" 
                    value={boothQuantity} 
                    onChange={(e) => setBoothQuantity(e.target.value)} 
                    className="modal-input" 
                  />
                </div>

                <div className="live-summary-panel">
                  <div className="summary-item">
                    <span>Total Units:</span>
                    <strong>{boothCards.length}</strong>
                  </div>
                  <div className="summary-item">
                    <span>Valuation:</span>
                    <strong style={{ color: 'var(--success)' }}>${totalValuation.toLocaleString()}</strong>
                  </div>
                </div>
              </div>

              {/* Dynamic Booth Cards Scrollable Container */}
              <div className="dynamic-cards-scroll-area">
                {boothCards.map((card, index) => (
                  <div key={index} className="single-booth-card-box">
                    <div className="card-box-header">
                      <span>Booth Unit #{index + 1}</span>
                      <Badge tone="info">{card.boothType.toUpperCase()}</Badge>
                    </div>

                    <div className="form-grid-3">
                      <div className="form-group">
                        <label>Booth Number*</label>
                        <input 
                          type="text" 
                          value={card.boothNumber} 
                          onChange={(e) => handleCardFieldChange(index, 'boothNumber', e.target.value)} 
                          className="modal-input" 
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label>Booth Name*</label>
                        <input 
                          type="text" 
                          value={card.boothName} 
                          onChange={(e) => handleCardFieldChange(index, 'boothName', e.target.value)} 
                          className="modal-input" 
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label>Booth Type</label>
                        <select 
                          value={card.boothType} 
                          onChange={(e) => handleCardFieldChange(index, 'boothType', e.target.value)} 
                          className="modal-select"
                        >
                          <option value="standard">Standard</option>
                          <option value="premium">Premium</option>
                          <option value="corner">Corner</option>
                          <option value="island">Island</option>
                        </select>
                      </div>
                    </div>

                    {/* 3D MODEL UPLOAD DROPZONE */}
                    <div className="form-group" style={{ marginTop: '12px' }}>
                      <label style={{ color: 'var(--primary)', fontWeight: 700 }}>Upload 3D Booth Model (.glb / .gltf)</label>
                      <div className="upload-dropzone-box">
                        <input 
                          type="file" 
                          accept=".glb,.gltf" 
                          id={`model-file-${index}`} 
                          style={{ display: 'none' }} 
                          onChange={(e) => handleFileChange(index, e)}
                        />
                        <label htmlFor={`model-file-${index}`} className="upload-dropzone-label">
                          <FiUploadCloud size={20} color="var(--primary)" />
                          <span>{card.modelFileName ? `Attached: ${card.modelFileName}` : 'Click here to browse & upload 3D model file'}</span>
                        </label>
                      </div>
                    </div>

                    <div className="form-grid-4" style={{ marginTop: '12px' }}>
                      <div className="form-group">
                        <label>Hall</label>
                        <input type="text" value={card.hall} onChange={(e) => handleCardFieldChange(index, 'hall', e.target.value)} className="modal-input" />
                      </div>
                      <div className="form-group">
                        <label>Zone</label>
                        <input type="text" value={card.zone} onChange={(e) => handleCardFieldChange(index, 'zone', e.target.value)} className="modal-input" />
                      </div>
                      <div className="form-group">
                        <label>Base Price ($)*</label>
                        <input type="number" value={card.price} onChange={(e) => handleCardFieldChange(index, 'price', e.target.value)} className="modal-input" required />
                      </div>
                      <div className="form-group">
                        <label>Status</label>
                        <select value={card.status} onChange={(e) => handleCardFieldChange(index, 'status', e.target.value)} className="modal-select">
                          <option value="available">Available</option>
                          <option value="reserved">Reserved</option>
                          <option value="booked">Booked</option>
                        </select>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

              <div className="modal-btn-row" style={{ marginTop: '20px' }}>
                <Button type="button" onClick={() => setConfigModalOpen(false)} className="modal-cancel-btn">Cancel</Button>
                <Button type="submit" disabled={isSubmitting} className="modal-submit-btn">
                  {isSubmitting ? 'Saving Enterprise Setup...' : `Save ${boothCards.length} Booth Units`}
                </Button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* 3D Model Live Preview Modal */}
      {previewModalOpen && (
        <div className="custom-modal-overlay" onClick={() => setPreviewModalOpen(false)}>
          <div className="enterprise-modal-content" style={{ maxWidth: '600px', height: '500px', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
            <div className="custom-modal-header">
              <h3>3D Model Live Preview</h3>
              <button className="custom-modal-close" onClick={() => setPreviewModalOpen(false)}>
                <FiX size={18} />
              </button>
            </div>
            <div style={{ flex: 1, width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#111', borderRadius: '8px', overflow: 'hidden' }}>
              {previewModelUrl ? (
                <model-viewer 
                  src={previewModelUrl} 
                  alt="3D Booth Model" 
                  auto-rotate 
                  camera-controls 
                  style={{ width: '100%', height: '100%' }}
                ></model-viewer>
              ) : (
                <p style={{ color: '#fff' }}>No model file found.</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}