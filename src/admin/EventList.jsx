import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiSearch } from 'react-icons/fi';
import toast from 'react-hot-toast';
import axios from 'axios';
import './EventList.css';

const renderStatusBadge = (status) => {
  return <span className={`el-badge el-badge-${status || 'upcoming'}`}>{status || 'upcoming'}</span>;
};

export default function EventList() {
  const [eventData, setEventData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [page, setPage] = useState(1);
  const perPage = 10;

  // Fetch events from MongoDB on component mount
  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/events');
      if (response.data.success) {
        setEventData(response.data.events);
      }
    } catch (err) {
      console.error('Error fetching events:', err);
      toast.error('Failed to load events from server');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      const response = await axios.delete(`http://localhost:5000/api/events/${id}`);
      if (response.data.success) {
        setEventData((prev) => prev.filter((e) => e._id !== id));
        toast.error(`"${name}" deleted successfully`);
      }
    } catch (err) {
      console.error('Error deleting event:', err);
      toast.error('Failed to delete event from database');
    }
  };

  // Filter events based on title/category and status
  const filtered = eventData.filter((e) => {
    const titleMatch = e.title || '';
    const categoryMatch = e.category || '';
    const matchSearch =
      titleMatch.toLowerCase().includes(search.toLowerCase()) ||
      categoryMatch.toLowerCase().includes(search.toLowerCase());
    
    const matchStatus = filterStatus === 'all' || e.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="el-page-container">
      <div className="el-wrapper">
        
        {/* Page Header */}
        <div className="el-page-header">
          <div>
            <div className="el-breadcrumb">Dashboard &gt; Events</div>
            <h1 className="el-title">Events</h1>
            <p className="el-subtitle">Manage all events and exhibitions from MongoDB</p>
          </div>
          <Link to="/events/create" className="el-btn-primary">
            <FiPlus size={16} /> New Event
          </Link>
        </div>

        {/* Main Content Card */}
        <div className="el-card">
          
          {/* Toolbar & Filters */}
          <div className="el-toolbar">
            <div className="el-search-box">
              <FiSearch className="el-search-icon" size={16} />
              <input
                type="text"
                placeholder="Search events or categories..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="el-filter-pills">
              {['all', 'active', 'upcoming', 'published', 'draft', 'completed', 'cancelled'].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setFilterStatus(s);
                    setPage(1);
                  }}
                  className={`el-pill ${filterStatus === s ? 'active' : ''}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Data Table */}
          <div className="el-table-container">
            <table className="el-table">
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Venue</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Capacity</th>
                  <th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="el-no-data">Loading events from database...</td>
                  </tr>
                ) : paged.length > 0 ? (
                  paged.map((row) => (
                    <tr key={row._id}>
                      <td>
                        <div className="el-event-info">
                          {row.banner ? (
                            <img 
                              src={row.banner.startsWith('http') ? row.banner : `http://localhost:5000/${row.banner}`} 
                              alt={row.title} 
                              className="el-event-img" 
                            />
                          ) : (
                            <div className="el-event-img" style={{ background: '#e2e8f0' }} />
                          )}
                          <div>
                            <p className="el-event-name">{row.title}</p>
                            <p className="el-event-sub">{row.category || 'General'} • {row.organizer || 'Admin'}</p>
                          </div>
                        </div>
                      </td>
                      <td><span className="el-text-muted">{row.location || row.venue || 'N/A'}</span></td>
                      <td>
                        <span className="el-text-muted">
                          {row.startDate ? new Date(row.startDate).toLocaleDateString() : 'N/A'}
                        </span>
                      </td>
                      <td>{renderStatusBadge(row.status)}</td>
                      <td>
                        <div className="el-tickets-wrap">
                          <p className="el-tickets-text">
                            Capacity: {row.capacity ? row.capacity.toLocaleString() : 'Unlimited'}
                          </p>
                        </div>
                      </td>
                      <td className="text-right">
                        <div className="el-actions-group">
                          <Link to={`/events/${row._id}`} className="el-action-btn" title="View Details">
                            <FiEye size={15} />
                          </Link>
                          <Link to={`/events/${row._id}/edit`} className="el-action-btn" title="Edit Event">
                            <FiEdit2 size={15} />
                          </Link>
                          <button
                            onClick={() => handleDelete(row._id, row.title)}
                            className="el-action-btn delete"
                            title="Delete Event"
                          >
                            <FiTrash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="el-no-data">No events found in database</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Footer */}
          <div className="el-pagination-footer">
            <p className="el-pagination-info">
              Showing page {page} of {totalPages}
            </p>
            <div className="el-pagination-btns">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="el-page-btn"
              >
                Previous
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="el-page-btn"
              >
                Next
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}