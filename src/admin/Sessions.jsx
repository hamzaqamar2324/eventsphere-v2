import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import './Sessions.css';

const initialSessionData = [
  {
    id: 1,
    title: 'Keynote: The Future of AI in Tech',
    speaker: 'Dr. Sarah Chen',
    type: 'Keynote',
    room: 'Main Hall A',
    time: '09:00 AM - 10:30 AM',
    duration: '90 mins',
    enrolled: 420,
    capacity: 500,
    status: 'live',
  },
  {
    id: 2,
    title: 'Interactive React & Next.js Workshop',
    speaker: 'Alex Rivera',
    type: 'Workshop',
    room: 'Lab 204',
    time: '11:00 AM - 01:00 PM',
    duration: '120 mins',
    enrolled: 150,
    capacity: 150,
    status: 'scheduled',
  },
  {
    id: 3,
    title: 'Cybersecurity Best Practices 2026',
    speaker: 'Michael Vance',
    type: 'Seminar',
    room: 'Auditorium B',
    time: '02:00 PM - 03:30 PM',
    duration: '90 mins',
    enrolled: 280,
    capacity: 350,
    status: 'scheduled',
  },
  {
    id: 4,
    title: 'Networking & Founder Lounge',
    speaker: 'Community Leads',
    type: 'Networking',
    room: 'Lounge Hall',
    time: '04:00 PM - 06:00 PM',
    duration: '120 mins',
    enrolled: 180,
    capacity: 200,
    status: 'completed',
  },
];

const renderTypeBadge = (type) => {
  const map = { Keynote: 'warning', Workshop: 'info', Seminar: 'success', Networking: 'neutral', Panel: 'default' };
  return <span className={`sess-badge sess-badge-${map[type] || 'default'}`}>{type}</span>;
};

const renderStatusBadge = (status) => {
  const map = { scheduled: 'info', live: 'success', completed: 'neutral' };
  return <span className={`sess-badge sess-badge-${map[status] || 'neutral'}`}>{status}</span>;
};

export default function Sessions() {
  const [sessionData, setSessionData] = useState(initialSessionData);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const perPage = 10;

  const filtered = sessionData.filter(
    (s) =>
      s.title.toLowerCase().includes(search.toLowerCase()) ||
      s.speaker.toLowerCase().includes(search.toLowerCase())
  );
  
  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const handleDelete = (id, title) => {
    setSessionData((prev) => prev.filter((s) => s.id !== id));
    toast.error(`"${title}" deleted successfully`);
  };

  const handleCreateSession = (data) => {
    const newSession = {
      id: Date.now(),
      title: data.title || 'New Session',
      speaker: data.speaker || 'TBD',
      type: data.type ? data.type.charAt(0).toUpperCase() + data.type.slice(1) : 'Keynote',
      room: data.room || 'Main Hall',
      time: data.time ? `${data.time}` : '10:00 AM',
      duration: data.duration ? `${data.duration} mins` : '60 mins',
      enrolled: 0,
      capacity: parseInt(data.capacity, 10) || 100,
      status: 'scheduled',
    };
    setSessionData([newSession, ...sessionData]);
    toast.success('Session created successfully!');
    setCreateOpen(false);
    reset();
  };

  return (
    <div className="sess-page-container">
      <div className="sess-wrapper">
        
        {/* Page Header */}
        <div className="sess-page-header">
          <div>
            <div className="sess-breadcrumb">Dashboard &gt; Sessions</div>
            <h1 className="sess-title">Sessions</h1>
            <p className="sess-subtitle">Manage event sessions, schedule, and speakers</p>
          </div>
          <button onClick={() => setCreateOpen(true)} className="sess-btn-primary">
            <FiPlus size={16} /> Add Session
          </button>
        </div>

        {/* Stats Grid */}
        <div className="sess-stats-grid">
          {[
            { label: 'Total', val: sessionData.length, color: 'text-white' },
            { label: 'Live Now', val: sessionData.filter((s) => s.status === 'live').length, color: 'text-emerald-400' },
            { label: 'Scheduled', val: sessionData.filter((s) => s.status === 'scheduled').length, color: 'text-cyan-400' },
            { label: 'Completed', val: sessionData.filter((s) => s.status === 'completed').length, color: 'text-gray-400' },
          ].map((s) => (
            <div key={s.label} className="sess-stat-card">
              <p className="sess-stat-label">{s.label}</p>
              <p className={`sess-stat-val ${s.color}`}>{s.val}</p>
            </div>
          ))}
        </div>

        {/* Main Card */}
        <div className="sess-card">
          
          {/* Toolbar */}
          <div className="sess-toolbar">
            <div className="sess-search-box">
              <FiSearch className="sess-search-icon" size={16} />
              <input
                type="text"
                placeholder="Search sessions..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          {/* Data Table */}
          <div className="sess-table-container">
            <table className="sess-table">
              <thead>
                <tr>
                  <th>Session</th>
                  <th>Type</th>
                  <th>Room</th>
                  <th>Time</th>
                  <th>Capacity</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paged.length > 0 ? (
                  paged.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <div>
                          <p className="sess-session-title">{r.title}</p>
                          <p className="sess-session-speaker">{r.speaker}</p>
                        </div>
                      </td>
                      <td>{renderTypeBadge(r.type)}</td>
                      <td><span className="sess-text-muted">{r.room}</span></td>
                      <td>
                        <div>
                          <p className="sess-time-main">{r.time}</p>
                          <p className="sess-time-sub">{r.duration}</p>
                        </div>
                      </td>
                      <td>
                        <div className="sess-capacity-wrap">
                          <p className="sess-capacity-text">
                            {r.enrolled} / {r.capacity}
                          </p>
                          <div className="sess-progress-bar">
                            <div
                              className="sess-progress-fill"
                              style={{ width: `${Math.min((r.enrolled / r.capacity) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td>{renderStatusBadge(r.status)}</td>
                      <td className="text-right">
                        <div className="sess-actions-group">
                          <button className="sess-action-btn" title="Edit Session">
                            <FiEdit2 size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(r.id, r.title)}
                            className="sess-action-btn delete"
                            title="Delete Session"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="sess-no-data">No sessions found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="sess-pagination-footer">
            <p className="sess-pagination-info">
              Showing page {page} of {totalPages}
            </p>
            <div className="sess-pagination-btns">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="sess-page-btn"
              >
                Previous
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="sess-page-btn"
              >
                Next
              </button>
            </div>
          </div>

        </div>

        {/* Modal for Creating Session */}
        {createOpen && (
          <div className="sess-modal-backdrop">
            <div className="sess-modal">
              <div className="sess-modal-header">
                <h2>Create Session</h2>
                <button onClick={() => setCreateOpen(false)} className="sess-modal-close">&times;</button>
              </div>
              <div className="sess-modal-body">
                <div className="sess-form-group">
                  <label>Session Title *</label>
                  <input type="text" placeholder="e.g. Keynote: The Future of AI" {...register('title')} />
                </div>
                <div className="sess-form-group">
                  <label>Description</label>
                  <textarea rows="3" placeholder="Session details..." {...register('description')} />
                </div>
                <div className="sess-form-row">
                  <div className="sess-form-group">
                    <label>Speaker</label>
                    <input type="text" placeholder="Dr. Sarah Chen" {...register('speaker')} />
                  </div>
                  <div className="sess-form-group">
                    <label>Moderator</label>
                    <input type="text" placeholder="Mark Johnson" {...register('moderator')} />
                  </div>
                </div>
                <div className="sess-form-row">
                  <div className="sess-form-group">
                    <label>Venue / Room</label>
                    <input type="text" placeholder="Main Hall" {...register('room')} />
                  </div>
                  <div className="sess-form-group">
                    <label>Type</label>
                    <select {...register('type')}>
                      <option value="keynote">Keynote</option>
                      <option value="workshop">Workshop</option>
                      <option value="seminar">Seminar</option>
                      <option value="panel">Panel Discussion</option>
                      <option value="networking">Networking</option>
                    </select>
                  </div>
                </div>
                <div className="sess-form-row-three">
                  <div className="sess-form-group">
                    <label>Date</label>
                    <input type="date" {...register('date')} />
                  </div>
                  <div className="sess-form-group">
                    <label>Start Time</label>
                    <input type="time" {...register('time')} />
                  </div>
                  <div className="sess-form-group">
                    <label>Duration (min)</label>
                    <input type="number" placeholder="60" {...register('duration')} />
                  </div>
                </div>
                <div className="sess-form-row">
                  <div className="sess-form-group">
                    <label>Capacity</label>
                    <input type="number" placeholder="500" {...register('capacity')} />
                  </div>
                  <div className="sess-form-group">
                    <label>Live Stream URL</label>
                    <input type="text" placeholder="https://zoom.us/..." {...register('liveUrl')} />
                  </div>
                </div>
              </div>
              <div className="sess-modal-footer">
                <button type="button" onClick={() => setCreateOpen(false)} className="sess-btn-secondary">
                  Cancel
                </button>
                <button type="button" onClick={handleSubmit(handleCreateSession)} className="sess-btn-primary">
                  Save Session
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}