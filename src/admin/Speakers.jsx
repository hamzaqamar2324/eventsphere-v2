import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiStar, FiMail, FiSearch } from 'react-icons/fi';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import './Speakers.css';

const initialSpeakerData = [
  {
    id: 1,
    name: 'Dr. Sarah Chen',
    avatar: 'SC',
    designation: 'Chief AI Officer',
    company: 'DeepLogic Inc.',
    topics: 'AI, Neural Networks, Machine Learning',
    sessions: 2,
    rating: 4.9,
    status: 'confirmed',
  },
  {
    id: 2,
    name: 'Alex Rivera',
    avatar: 'AR',
    designation: 'Lead Frontend Architect',
    company: 'Vercel',
    topics: 'React, Next.js, Web Performance',
    sessions: 1,
    rating: 4.8,
    status: 'confirmed',
  },
  {
    id: 3,
    name: 'Michael Vance',
    avatar: 'MV',
    designation: 'VP of Cybersecurity',
    company: 'CloudGuard',
    topics: 'Zero Trust, Cloud Security',
    sessions: 1,
    rating: 4.7,
    status: 'pending',
  },
  {
    id: 4,
    name: 'Elena Rostova',
    avatar: 'ER',
    designation: 'Product Design Lead',
    company: 'Figma',
    topics: 'Design Systems, UI/UX Trends',
    sessions: 0,
    rating: 4.6,
    status: 'invited',
  },
];

const renderStatusBadge = (status) => {
  const map = { confirmed: 'success', pending: 'warning', invited: 'info' };
  return <span className={`spk-badge spk-badge-${map[status] || 'neutral'}`}>{status}</span>;
};

export default function Speakers() {
  const [speakerData, setSpeakerData] = useState(initialSpeakerData);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const { register, handleSubmit, reset } = useForm();
  const perPage = 10;

  const filtered = speakerData.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.company.toLowerCase().includes(search.toLowerCase())
  );
  
  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const handleDelete = (id, name) => {
    setSpeakerData((prev) => prev.filter((s) => s.id !== id));
    toast.error(`"${name}" deleted successfully`);
  };

  const handleSendInvite = (data) => {
    const initials = data.name ? data.name.split(' ').map((n) => n[0]).join('').toUpperCase() : 'SP';
    const newSpeaker = {
      id: Date.now(),
      name: data.name || 'New Speaker',
      avatar: initials,
      designation: data.designation || 'Speaker',
      company: data.company || 'Independent',
      topics: data.topics || 'Tech & Future',
      sessions: 0,
      rating: 5.0,
      status: 'invited',
    };

    setSpeakerData([newSpeaker, ...speakerData]);
    toast.success('Invitation sent successfully!');
    setInviteOpen(false);
    reset();
  };

  return (
    <div className="spk-page-container">
      <div className="spk-wrapper">
        
        {/* Page Header */}
        <div className="spk-page-header">
          <div>
            <div className="spk-breadcrumb">Dashboard &gt; Speakers</div>
            <h1 className="spk-title">Speakers</h1>
            <p className="spk-subtitle">Manage speakers, sessions, and performance</p>
          </div>
          <button onClick={() => setInviteOpen(true)} className="spk-btn-primary">
            <FiPlus size={16} /> Invite Speaker
          </button>
        </div>

        {/* Stats Grid */}
        <div className="spk-stats-grid">
          {[
            { label: 'Total', val: speakerData.length, color: 'text-white' },
            { label: 'Confirmed', val: speakerData.filter((s) => s.status === 'confirmed').length, color: 'text-emerald-400' },
            { label: 'Pending', val: speakerData.filter((s) => s.status === 'pending').length, color: 'text-orange-400' },
            { label: 'Invited', val: speakerData.filter((s) => s.status === 'invited').length, color: 'text-cyan-400' },
          ].map((s) => (
            <div key={s.label} className="spk-stat-card">
              <p className="spk-stat-label">{s.label}</p>
              <p className={`spk-stat-val ${s.color}`}>{s.val}</p>
            </div>
          ))}
        </div>

        {/* Main Card */}
        <div className="spk-card">
          
          {/* Toolbar */}
          <div className="spk-toolbar">
            <div className="spk-search-box">
              <FiSearch className="spk-search-icon" size={16} />
              <input
                type="text"
                placeholder="Search speakers..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          {/* Data Table */}
          <div className="spk-table-container">
            <table className="spk-table">
              <thead>
                <tr>
                  <th>Speaker</th>
                  <th>Topics</th>
                  <th>Sessions</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {paged.length > 0 ? (
                  paged.map((r) => (
                    <tr key={r.id}>
                      <td>
                        <div className="spk-info-wrap">
                          <div className="spk-avatar">{r.avatar}</div>
                          <div>
                            <p className="spk-name">{r.name}</p>
                            <p className="spk-designation">{r.designation} @ {r.company}</p>
                          </div>
                        </div>
                      </td>
                      <td><span className="spk-topics">{r.topics}</span></td>
                      <td><span className="spk-sessions">{r.sessions}</span></td>
                      <td>
                        <div className="spk-rating-wrap">
                          <FiStar size={13} className="spk-star-icon" />
                          <span className="spk-rating-text">{r.rating}</span>
                        </div>
                      </td>
                      <td>{renderStatusBadge(r.status)}</td>
                      <td className="text-right">
                        <div className="spk-actions-group">
                          <button onClick={() => setSelected(r)} className="spk-action-btn" title="Edit Profile">
                            <FiEdit2 size={14} />
                          </button>
                          <button onClick={() => toast.success(`Email action triggered for ${r.name}`)} className="spk-action-btn" title="Send Email">
                            <FiMail size={14} />
                          </button>
                          <button
                            onClick={() => handleDelete(r.id, r.name)}
                            className="spk-action-btn delete"
                            title="Delete Speaker"
                          >
                            <FiTrash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="spk-no-data">No speakers found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="spk-pagination-footer">
            <p className="spk-pagination-info">
              Showing page {page} of {totalPages}
            </p>
            <div className="spk-pagination-btns">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="spk-page-btn"
              >
                Previous
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="spk-page-btn"
              >
                Next
              </button>
            </div>
          </div>

        </div>

        {/* Profile Modal */}
        {selected && (
          <div className="spk-modal-backdrop">
            <div className="spk-modal">
              <div className="spk-modal-header">
                <h2>{selected.name}</h2>
                <button onClick={() => setSelected(null)} className="spk-modal-close">&times;</button>
              </div>
              <div className="spk-modal-body">
                <div className="spk-profile-header-box">
                  <div className="spk-modal-avatar">{selected.avatar}</div>
                  <div>
                    <h3 className="spk-modal-name">{selected.name}</h3>
                    <p className="spk-modal-sub">{selected.designation} at {selected.company}</p>
                    <div className="spk-modal-rating-row">
                      <FiStar size={13} className="spk-star-icon" />
                      <span className="spk-modal-rating-num">{selected.rating}</span>
                      <span className={`spk-badge spk-badge-${selected.status === 'confirmed' ? 'success' : selected.status === 'pending' ? 'warning' : 'info'}`}>
                        {selected.status}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="spk-profile-grid">
                  <div className="spk-profile-info-card">
                    <p className="spk-info-label">SESSIONS</p>
                    <p className="spk-info-value">{selected.sessions}</p>
                  </div>
                  <div className="spk-profile-info-card">
                    <p className="spk-info-label">TOPICS</p>
                    <p className="spk-info-value">{selected.topics}</p>
                  </div>
                </div>
              </div>
              <div className="spk-modal-footer">
                <button
                  type="button"
                  onClick={() => {
                    toast.success('Speaker confirmed successfully!');
                    setSelected(null);
                  }}
                  className="spk-btn-primary"
                >
                  Confirm Speaker
                </button>
                <button
                  type="button"
                  onClick={() => {
                    toast.success(`Email panel opened for ${selected.name}`);
                  }}
                  className="spk-btn-secondary"
                >
                  <FiMail size={14} /> Email
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Invite Modal */}
        {inviteOpen && (
          <div className="spk-modal-backdrop">
            <div className="spk-modal">
              <div className="spk-modal-header">
                <h2>Invite Speaker</h2>
                <button onClick={() => setInviteOpen(false)} className="spk-modal-close">&times;</button>
              </div>
              <div className="spk-modal-body">
                <div className="spk-form-row">
                  <div className="spk-form-group">
                    <label>Full Name *</label>
                    <input type="text" placeholder="Dr. Sarah Chen" {...register('name')} />
                  </div>
                  <div className="spk-form-group">
                    <label>Email *</label>
                    <input type="email" placeholder="sarah@company.com" {...register('email')} />
                  </div>
                </div>
                <div className="spk-form-row">
                  <div className="spk-form-group">
                    <label>Company</label>
                    <input type="text" placeholder="DeepLogic Inc." {...register('company')} />
                  </div>
                  <div className="spk-form-group">
                    <label>Designation</label>
                    <input type="text" placeholder="Chief AI Officer" {...register('designation')} />
                  </div>
                </div>
                <div className="spk-form-group">
                  <label>Topics</label>
                  <input type="text" placeholder="AI, Machine Learning, Data Science" {...register('topics')} />
                </div>
                <div className="spk-form-group">
                  <label>Personal Message</label>
                  <textarea rows="3" placeholder="Write a personalized invitation..." {...register('message')} />
                </div>
              </div>
              <div className="spk-modal-footer">
                <button type="button" onClick={() => setInviteOpen(false)} className="spk-btn-secondary">
                  Cancel
                </button>
                <button type="button" onClick={handleSubmit(handleSendInvite)} className="spk-btn-primary">
                  Send Invite
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}