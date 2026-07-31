import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiCheck, FiX, FiMessageSquare, FiDownload } from 'react-icons/fi';
import { Card, PageHeader, Breadcrumb, Badge, Button, SearchInput, Pagination, DataTable, Modal } from '@/components/ui';
import axios from 'axios';
import toast from 'react-hot-toast';
import styles from './Exhibitors.module.css';

const statusTone = { approved: 'success', pending: 'warning', rejected: 'danger' };
const paymentTone = { paid: 'success', pending: 'warning', unpaid: 'danger' };

export default function Exhibitors() {
  const [exhibitorData, setExhibitorData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newExhibitor, setNewExhibitor] = useState({
    company: '',
    owner: '',
    email: '',
    password: '',
    phone: '',
    category: '',
    boothSize: '',
    payment: 'unpaid'
  });
  const [submittingAdd, setSubmittingAdd] = useState(false);

  const perPage = 10;

  const fetchExhibitors = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/exhibitors');
      setExhibitorData(response.data);
    } catch (error) {
      toast.error('Failed to load exhibitors from database');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExhibitors();
  }, []);

  const filtered = exhibitorData.filter((e) =>
    (e.company || '').toLowerCase().includes(search.toLowerCase()) ||
    (e.owner || e.email || '').toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const handleStatusUpdate = async (id, newStatus, companyName) => {
    try {
      if (newStatus === 'rejected') {
        await axios.delete(`http://localhost:5000/api/exhibitors/${id}`);
        toast.success(`${companyName} has been rejected and removed`);
        
        setExhibitorData(prev => prev.filter(item => (item._id || item.id) !== id));
      } else {
        await axios.put(`http://localhost:5000/api/exhibitors/${id}/status`, { status: newStatus });
        toast.success(`${companyName} marked as ${newStatus}`);
        
        setExhibitorData(prev => prev.map(item => {
          const itemId = item._id || item.id;
          if (itemId === id) {
            return { ...item, status: newStatus };
          }
          return item;
        }));
      }

      if (selected && (selected._id === id || selected.id === id)) {
        setSelected(null);
      }
    } catch (error) {
      toast.error('Failed to process action');
    }
  };

  const handleAddExhibitorChange = (e) => {
    const { name, value } = e.target;
    setNewExhibitor(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveExhibitor = async (e) => {
    e.preventDefault();
    if (!newExhibitor.company || !newExhibitor.email) {
      toast.error('Company Name and Email are required!');
      return;
    }

    try {
      setSubmittingAdd(true);
      const payload = {
        ...newExhibitor,
        status: 'pending',
      };

      await axios.post('http://localhost:5000/api/exhibitors', payload);
      toast.success('Exhibitor added successfully!');
      setIsAddModalOpen(false);
      setNewExhibitor({ company: '', owner: '', email: '', password: '', phone: '', category: '', boothSize: '', payment: 'unpaid' });
      fetchExhibitors();
    } catch (error) {
      toast.error(error.response?.data?.message || error.response?.data?.error || 'Failed to add exhibitor');
    } finally {
      setSubmittingAdd(false);
    }
  };

  const handleExportCSV = () => {
    if (exhibitorData.length === 0) {
      toast.error('No data available to export');
      return;
    }

    const headers = ['Company', 'Owner', 'Email', 'Phone', 'Category', 'Booth Size', 'Status', 'Payment'];
    const rows = exhibitorData.map(e => [
      `"${e.company || ''}"`,
      `"${e.owner || ''}"`,
      `"${e.email || ''}"`,
      `"${e.phone || ''}"`,
      `"${e.category || ''}"`,
      `"${e.boothSize || e.booth || ''}"`,
      `"${e.status || 'pending'}"`,
      `"${e.payment || 'unpaid'}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `exhibitors_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Exhibitors data exported successfully!');
  };

  const columns = [
    {
      key: 'company',
      header: 'Company',
      render: (r) => (
        <div className={styles.attendeeContainer}>
          <div className={styles.avatarCircle}>{r.company ? r.company.charAt(0) : 'E'}</div>
          <div>
            <p className={styles.attendeeName}>{r.company}</p>
            <p className={styles.attendeeEmail}>{r.owner || r.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'category', header: 'Category', render: r => <Badge tone="info">{r.category || 'General'}</Badge> },
    { key: 'boothSize', header: 'Booth Size', render: r => <span className={styles.countryText}>{r.boothSize || r.booth || 'N/A'}m</span> },
    { key: 'status', header: 'Status', render: r => <Badge tone={statusTone[r.status] || 'warning'}>{r.status || 'pending'}</Badge> },
    { key: 'payment', header: 'Payment', render: r => <Badge tone={paymentTone[r.payment] || 'warning'}>{r.payment || 'unpaid'}</Badge> },
    {
      key: 'actions',
      header: '',
      render: (r) => (
        <div className={styles.actionsContainer}>
          <button onClick={() => handleStatusUpdate(r._id || r.id, 'approved', r.company)} className={styles.actionButton} title="Approve">
            <FiCheck size={14} color="#10b981" />
          </button>
          <button onClick={() => handleStatusUpdate(r._id || r.id, 'rejected', r.company)} className={styles.actionButton} title="Reject & Delete">
            <FiX size={14} color="#f87171" />
          </button>
          <button onClick={() => setSelected(r)} className={styles.actionButton} title="View Details">
            <FiEdit2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <PageHeader
        title="Exhibitors"
        subtitle="Manage exhibitor applications and booth assignments"
        breadcrumb={<Breadcrumb items={[{ label: 'Dashboard', to: '/admin' }, { label: 'Exhibitors' }]} />}
        actions={
          <div className={styles.headerActions}>
            <Button
              onClick={handleExportCSV}
              size="sm"
              style={{
                height: "48px", minWidth: "120px", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", border: "1px solid #374151", borderRadius: "14px", background: "#1F2937", color: "#F9FAFB", fontSize: "15px", fontWeight: "600", whiteSpace: "nowrap", cursor: "pointer", boxShadow: "0 8px 20px rgba(0,0,0,.35)", transition: "all .25s ease",
              }}
            >
              <FiDownload size={18} />
              Export
            </Button>
            <Button
              onClick={() => setIsAddModalOpen(true)}
              style={{
                height: "48px", minWidth: "185px", padding: "0 22px", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", border: "none", borderRadius: "14px", background: "linear-gradient(135deg, #2563EB, #1D4ED8)", color: "#fff", fontSize: "15px", fontWeight: "600", whiteSpace: "nowrap", cursor: "pointer", boxShadow: "0 10px 25px rgba(37,99,235,.35)", transition: "all .25s ease",
              }}
            >
              <FiPlus size={18} />
              Add Exhibitor
            </Button>
          </div>
        }
      />

      <div className={styles.statsGrid}>
        {[
          { label: 'Total', val: exhibitorData.length, color: '#ffffff' },
          { label: 'Approved', val: exhibitorData.filter(e => e.status === 'approved').length, color: '#10b981' },
          { label: 'Pending', val: exhibitorData.filter(e => e.status === 'pending' || !e.status).length, color: '#f59e0b' },
          { label: 'Rejected', val: exhibitorData.filter(e => e.status === 'rejected').length, color: '#f87171' },
        ].map(s => (
          <div key={s.label} className={styles.statCard}>
            <p className={styles.statLabel}>{s.label}</p>
            <p className={styles.statValue} style={{ color: s.color }}>{s.val}</p>
          </div>
        ))}
      </div>

      <Card>
        <div className={styles.cardHeader}>
          <div className={styles.searchBox}>
            <SearchInput value={search} onChange={setSearch} placeholder="Search exhibitors..." />
          </div>
        </div>
        <div className={styles.tableWrapper}>
          <DataTable columns={columns} data={paged} />
        </div>
        <div className={styles.cardFooter}>
          <Pagination page={page} totalPages={totalPages} onPage={setPage} />
        </div>
      </Card>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.company} subtitle="Exhibitor Details">
        {selected && (
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <div className={styles.modalAvatar}>{selected.company ? selected.company.charAt(0) : 'E'}</div>
              <div>
                <h3 className={styles.modalTitle}>{selected.company}</h3>
                <p className={styles.modalEmail}>{selected.email}</p>
                <div className={styles.modalBadges}>
                  <Badge tone={statusTone[selected.status] || 'warning'}>{selected.status || 'pending'}</Badge>
                  <Badge tone={paymentTone[selected.payment] || 'warning'}>{selected.payment || 'unpaid'}</Badge>
                </div>
              </div>
            </div>
            <div className={styles.modalGrid}>
              {[
                { l: 'Owner', v: selected.owner || 'N/A' },
                { l: 'Phone', v: selected.phone || 'N/A' },
                { l: 'Category', v: selected.category || 'N/A' },
                { l: 'Booth Size', v: (selected.boothSize || selected.booth || 'N/A') + 'm' },
              ].map(f => (
                <div key={f.l} className={styles.modalField}>
                  <p className={styles.modalFieldLabel}>{f.l}</p>
                  <p className={styles.modalFieldValue}>{f.v}</p>
                </div>
              ))}
            </div>
            <div className={styles.modalActions}>
              <Button onClick={() => handleStatusUpdate(selected._id || selected.id, 'approved', selected.company)}>
                <FiCheck size={14} /> Approve
              </Button>
              <Button variant="danger" onClick={() => handleStatusUpdate(selected._id || selected.id, 'rejected', selected.company)}>
                <FiX size={14} /> Reject & Delete
              </Button>
              <Button variant="secondary" onClick={() => toast('Message sent', { icon: '✉' })}>
                <FiMessageSquare size={14} /> Message
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Add New Exhibitor" subtitle="Register a new exhibitor into the system">
        <form onSubmit={handleSaveExhibitor} style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '15px 5px', width: '100%', boxSizing: 'border-box' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Company Name *</label>
              <input type="text" name="company" value={newExhibitor.company} onChange={handleAddExhibitorChange} placeholder="Enter company name" required style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Owner / Contact Person</label>
              <input type="text" name="owner" value={newExhibitor.owner} onChange={handleAddExhibitorChange} placeholder="Enter owner name" style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Email Address *</label>
              <input type="email" name="email" value={newExhibitor.email} onChange={handleAddExhibitorChange} placeholder="company@example.com" required style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Login Password *</label>
              <input type="text" name="password" value={newExhibitor.password} onChange={handleAddExhibitorChange} placeholder="Set login password (default: 123456)" style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Phone Number</label>
              <input type="text" name="phone" value={newExhibitor.phone} onChange={handleAddExhibitorChange} placeholder="+1 (555) 000-0000" style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Category</label>
              <input type="text" name="category" value={newExhibitor.category} onChange={handleAddExhibitorChange} placeholder="e.g. Technology" style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', width: '100%' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Booth Size (meters)</label>
              <input type="text" name="boothSize" value={newExhibitor.boothSize} onChange={handleAddExhibitorChange} placeholder="e.g. 3x3" style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: '#94a3b8' }}>Payment Status</label>
              <select name="payment" value={newExhibitor.payment} onChange={handleAddExhibitorChange} style={{ height: '42px', padding: '0 12px', background: '#0f172a', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: '#ffffff', fontSize: '13px', outline: 'none', width: '100%', boxSizing: 'border-box' }}>
                <option value="unpaid">Unpaid</option>
                <option value="pending">Pending</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px', paddingTop: '15px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
            <Button type="button" variant="secondary" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={submittingAdd}>
              {submittingAdd ? 'Saving...' : 'Save Exhibitor'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}