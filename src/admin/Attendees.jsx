import { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiMail, FiDownload, FiPrinter, FiLoader, FiTrash2 } from 'react-icons/fi';
import { Card, PageHeader, Breadcrumb, Badge, Button, SearchInput, Pagination, DataTable, Modal, Input, Select } from '@/components/ui';
import toast from 'react-hot-toast';
import axios from 'axios';
import styles from './Attendees.module.css';

const statusTone = { approved: 'success', pending: 'warning', rejected: 'danger', 'checked-in': 'success', registered: 'info', 'checked-out': 'neutral', 'no-show': 'danger' };
const ticketTone = { VIP: 'warning', Regular: 'info', Student: 'neutral', Free: 'default' };

export default function Attendees() {
  const [attendeeData, setAttendeeData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', password: '', phone: '', country: '', ticket: 'Regular', payment: 'unpaid', status: 'pending'
  });

  const perPage = 10;
  const API_URL = 'http://localhost:5000/api/attendees';

  const fetchAttendees = async () => {
    try {
      setLoading(true);
      const res = await axios.get(API_URL);
      setAttendeeData(res.data);
    } catch (error) {
      console.error("Fetch Error:", error);
      toast.error("Failed to fetch attendees from server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendees();
  }, []);

  const handleExport = () => {
    if (filtered.length === 0) return toast.error("No data to export");

    const headers = ["Attendee Name", "Email", "Phone", "Country", "Ticket", "Status", "Payment", "Date"];
    const rows = filtered.map(a => [
      `"${a.fullName || a.name || ''}"`, 
      `"${a.email}"`, 
      `"${a.contact || a.phone || 'N/A'}"`, 
      `"${a.country || 'N/A'}"`, 
      `"${a.ticket || 'Regular'}"`, 
      `"${a.status || 'pending'}"`, 
      `"${a.payment || 'pending'}"`, 
      `"${new Date(a.createdAt || Date.now()).toLocaleDateString()}"`
    ]);

    const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const date = new Date().toISOString().split('T')[0];
    
    link.href = url;
    link.setAttribute("download", `Attendees_${date}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("CSV Exported Successfully");
  };

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      return toast.error("Name, Email and Password are required");
    }

    setSubmitting(true);
    try {
      const payload = {
        fullName: formData.name,
        name: formData.name,
        email: formData.email,
        password: formData.password,
        contact: formData.phone,
        phone: formData.phone,
        country: formData.country,
        ticket: formData.ticket,
        payment: formData.payment,
        status: formData.status
      };

      const res = await axios.post(API_URL, payload);
      setAttendeeData(prev => [res.data, ...prev]);
      toast.success("Attendee added successfully and saved to DB!");
      
      setFormData({ name: '', email: '', password: '', phone: '', country: '', ticket: 'Regular', payment: 'unpaid', status: 'pending' });
      setIsAddOpen(false);
      fetchAttendees();
    } catch (error) {
      console.error("Add Error:", error);
      toast.error(error.response?.data?.error || "Failed to add attendee");
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    if (!selected) return;

    try {
      const userId = selected._id || selected.id;
      const payload = {
        fullName: selected.fullName || selected.name,
        name: selected.fullName || selected.name,
        email: selected.email,
        contact: selected.contact || selected.phone,
        phone: selected.contact || selected.phone,
        country: selected.country,
        ticket: selected.ticket,
        payment: selected.payment,
        status: selected.status
      };

      const res = await axios.put(`${API_URL}/${userId}`, payload);
      const updatedItem = res.data.updatedUser || res.data;
      
      setAttendeeData(prev => prev.map(item => (item._id || item.id) === userId ? updatedItem : item));
      toast.success("Attendee updated successfully!");
      setSelected(null);
      fetchAttendees();
    } catch (error) {
      console.error("Update Error:", error);
      toast.error("Failed to update attendee");
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm("Are you sure you want to delete this attendee?")) return;

    try {
      await axios.delete(`${API_URL}/${userId}`);
      setAttendeeData(prev => prev.filter(item => (item._id || item.id) !== userId));
      toast.success("Attendee deleted successfully!");
      setSelected(null);
      fetchAttendees();
    } catch (error) {
      console.error("Delete Error:", error);
      toast.error("Failed to delete attendee");
    }
  };

  const filtered = attendeeData.filter((a) =>
    (a.fullName || a.name || '').toLowerCase().includes(search.toLowerCase()) ||
    (a.email || '').toLowerCase().includes(search.toLowerCase())
  );
  
  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const columns = [
    {
      key: 'name',
      header: 'Attendee',
      render: (r) => {
        const displayName = r.fullName || r.name || 'User';
        return (
          <div className={styles.attendeeContainer}>
            <div className={styles.avatarCircle}>{displayName.charAt(0).toUpperCase()}</div>
            <div>
              <p className={styles.attendeeName}>{displayName}</p>
              <p className={styles.attendeeEmail}>{r.email}</p>
            </div>
          </div>
        );
      },
    },
    { key: 'country', header: 'Country', render: r => <span className={styles.countryText}>{r.country || 'N/A'}</span> },
    { key: 'ticket', header: 'Ticket', render: r => <Badge tone={ticketTone[r.ticket] || 'default'}>{r.ticket || 'Standard'}</Badge> },
    { key: 'status', header: 'Status', render: r => <Badge tone={statusTone[r.status] || 'warning'}>{r.status || 'pending'}</Badge> },
    { key: 'payment', header: 'Payment', render: r => <Badge tone={r.payment === 'paid' ? 'success' : 'warning'}>{r.payment || 'pending'}</Badge> },
    {
      key: 'actions',
      header: '',
      render: (r) => (
        <div className={styles.actionsContainer}>
          <button onClick={() => setSelected(r)} className={styles.actionButton} title="View / Edit">
            <FiEdit2 size={14} />
          </button>
          
          <button 
            onClick={() => window.location.href = `mailto:${r.email}?subject=EventSphere Invitation`} 
            className={styles.actionButton} 
            title="Send Email"
          >
            <FiMail size={14} />
          </button>
          
          <button 
            onClick={() => {
              const printWindow = window.open('', '_blank');
              printWindow.document.write(`
                <html>
                  <head>
                    <title>Attendee Badge - ${r.fullName || r.name}</title>
                    <style>
                      body { font-family: Arial, sans-serif; text-align: center; padding: 40px; }
                      .badge-card { border: 2px dashed #2563eb; border-radius: 12px; padding: 30px; width: 320px; margin: auto; background: #f8fafc; }
                      h2 { color: #1e293b; margin-bottom: 5px; }
                      p { color: #475569; margin: 8px 0; }
                      .ticket-badge { display: inline-block; background: #2563eb; color: #fff; padding: 5px 15px; border-radius: 20px; font-weight: bold; margin-top: 15px; }
                    </style>
                  </head>
                  <body>
                    <div class="badge-card">
                      <h2>EventSphere Pass</h2>
                      <hr style="border: 0; border-top: 1px solid #cbd5e1; margin: 15px 0;"/>
                      <h3 style="font-size: 22px; color: #0f172a;">${r.fullName || r.name}</h3>
                      <p><strong>Email:</strong> ${r.email}</p>
                      <p><strong>Country:</strong> ${r.country || 'N/A'}</p>
                      <div class="ticket-badge">${r.ticket || 'Regular'}</div>
                    </div>
                  </body>
                </html>
              `);
              printWindow.document.close();
              printWindow.focus();
              setTimeout(() => { printWindow.print(); }, 500);
            }} 
            className={styles.actionButton} 
            title="Print Badge"
          >
            <FiPrinter size={14} />
          </button>

          <button 
            onClick={() => handleDelete(r._id || r.id)} 
            className={styles.actionButton} 
            title="Delete"
            style={{ color: '#ef4444' }}
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      <PageHeader
        title="Attendees"
        subtitle="Manage registered attendees and check-in status"
        breadcrumb={<Breadcrumb items={[{ label: 'Dashboard', to: '/admin' }, { label: 'Attendees' }]} />}
        actions={
          <div className={styles.headerActions}>
            <Button onClick={handleExport} variant="secondary" size="sm" style={{ backgroundColor: '#1e293b', color: '#f1f5f9', display: 'flex', alignItems: 'center', gap: '8px', height: '38px', padding: '0 16px', borderRadius: '8px' }}>
              <FiDownload size={14} /> Export
            </Button>
            <Button onClick={() => setIsAddOpen(true)} size="sm" style={{ backgroundColor: '#2563eb', color: '#ffffff', display: 'flex', alignItems: 'center', gap: '8px', height: '38px', padding: '0 18px', borderRadius: '8px', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)' }}>
              <FiPlus size={18} /> Add Attendee
            </Button>
          </div>
        }
      />

      <div className={styles.statsGrid}>
        {[
          { label: 'Total', val: attendeeData.length, color: '#ffffff' },
          { label: 'Approved', val: attendeeData.filter(a => a.status === 'approved').length, color: '#10b981' },
          { label: 'Pending', val: attendeeData.filter(a => a.status === 'pending' || !a.status).length, color: '#fbbf24' },
          { label: 'Rejected', val: attendeeData.filter(a => a.status === 'rejected').length, color: '#f87171' },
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
            <SearchInput value={search} onChange={search => setSearch(search)} placeholder="Search attendees..." />
          </div>
        </div>
        <div className={styles.tableWrapper}>
          {attendeeData.length === 0 && !loading ? (
            <div style={{ textAlign: 'center', padding: '40px', color: '#94a3b8' }}>
              <p style={{ fontSize: '16px', fontWeight: '500' }}>No attendees found in database.</p>
              <p style={{ fontSize: '13px', marginTop: '6px' }}>Click "Add Attendee" above to create one.</p>
            </div>
          ) : (
            <DataTable columns={columns} data={paged} loading={loading} />
          )}
        </div>
        <div className={styles.cardFooter}>
          <Pagination page={page} totalPages={totalPages} onPage={setPage} />
        </div>
      </Card>

      <Modal 
        open={isAddOpen} 
        onClose={() => setIsAddOpen(false)} 
        title="Add New Attendee"
        className={styles.addModalWrapper}
      >
        <form onSubmit={handleAddSubmit} className={styles.modalContent}>
          <div className={styles.formGrid}>
            <Input label="Name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="Full Name" />
            <Input label="Email" type="email" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="email@example.com" />
            <Input label="Password" type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} placeholder="Login Password" />
            <Input label="Phone" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} placeholder="+123456789" />
            <Input label="Country" value={formData.country} onChange={e => setFormData({...formData, country: e.target.value})} placeholder="e.g. USA" />
            <Select label="Ticket" options={[{value:'Regular', label:'Regular'}, {value:'VIP', label:'VIP'}, {value:'Student', label:'Student'}, {value:'Free', label:'Free'}]} value={formData.ticket} onChange={e => setFormData({...formData, ticket: e.target.value})} />
            <Select label="Status" options={[{value:'pending', label:'Pending'}, {value:'approved', label:'Approved'}, {value:'rejected', label:'Rejected'}]} value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})} />
            <Select label="Payment" options={[{value:'pending', label:'Pending'}, {value:'paid', label:'Paid'}]} value={formData.payment} onChange={e => setFormData({...formData, payment: e.target.value})} />
          </div>
          <div className={styles.modalActions}>
            <Button variant="secondary" onClick={() => setIsAddOpen(false)} disabled={submitting}>Cancel</Button>
            <Button type="submit" disabled={submitting} style={{ backgroundColor: '#2563eb', minWidth: '120px' }}>
              {submitting ? <FiLoader className={styles.spinner} /> : 'Save Attendee'}
            </Button>
          </div>
        </form>
      </Modal>

      <Modal open={!!selected} onClose={() => setSelected(null)} title={selected?.fullName || selected?.name || 'Attendee Profile'} subtitle="View or Edit Details">
        {selected && (
          <form onSubmit={handleUpdateSubmit} className={styles.modalContent}>
            
            <div style={{ marginBottom: '16px' }}>
              <p style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Personal Information</p>
              <div className={styles.formGrid}>
                <Input label="Full Name" value={selected.fullName || selected.name || ''} onChange={e => setSelected({...selected, fullName: e.target.value})} required />
                <Input label="Email" value={selected.email || ''} onChange={e => setSelected({...selected, email: e.target.value})} required />
                <Input label="Phone" value={selected.contact || selected.phone || ''} onChange={e => setSelected({...selected, contact: e.target.value})} />
                <Input label="Country" value={selected.country || ''} onChange={e => setSelected({...selected, country: e.target.value})} />
                <Select label="Ticket" options={[{value:'Regular', label:'Regular'}, {value:'VIP', label:'VIP'}, {value:'Student', label:'Student'}, {value:'Free', label:'Free'}]} value={selected.ticket || 'Regular'} onChange={e => setSelected({...selected, ticket: e.target.value})} />
              </div>
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px', marginBottom: '20px' }}>
              <p style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '10px' }}>Approval & Payment Controls</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <Select label="Approval Status" options={[{value:'pending', label:'Pending'}, {value:'approved', label:'Approved'}, {value:'rejected', label:'Rejected'}]} value={selected.status || 'pending'} onChange={e => setSelected({...selected, status: e.target.value})} />
                <Select label="Payment Status" options={[{value:'pending', label:'Pending'}, {value:'paid', label:'Paid'}]} value={selected.payment || 'pending'} onChange={e => setSelected({...selected, payment: e.target.value})} />
              </div>
            </div>

            <div className={styles.modalActions} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '16px' }}>
              <Button type="button" onClick={() => handleDelete(selected._id || selected.id)} style={{ backgroundColor: '#ef4444', color: '#fff', border: 'none' }}>Delete Attendee</Button>
              
              <div style={{ display: 'flex', gap: '10px' }}>
                <Button type="button" variant="secondary" onClick={() => setSelected(null)}>Cancel</Button>
                <Button type="submit" style={{ backgroundColor: '#2563eb', color: '#fff' }}>Save Changes</Button>
              </div>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}