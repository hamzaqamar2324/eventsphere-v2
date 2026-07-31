import { useState } from 'react';
import { FiPlus, FiEdit2, FiTrash2, FiKey, FiUserX } from 'react-icons/fi';
import { Card, PageHeader, Breadcrumb, Badge, Button, SearchInput, Pagination, DataTable, Modal } from '@/components/ui';
import { Input, Select } from '@/components/ui';

import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import './UserManagement.css';

// Initial mock data to prevent undefined errors
const initialUserData = [
  {
    id: 1,
    name: 'Alex Rivera',
    email: 'alex@eventsphere.io',
    avatar: 'AR',
    role: 'Super Admin',
    status: 'active',
    lastLogin: '10 mins ago',
    joined: 'Jan 15, 2026',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    email: 'sarah@eventsphere.io',
    avatar: 'SC',
    role: 'Manager',
    status: 'active',
    lastLogin: '2 hours ago',
    joined: 'Feb 01, 2026',
  },
  {
    id: 3,
    name: 'Michael Vance',
    email: 'michael@eventsphere.io',
    avatar: 'MV',
    role: 'Staff',
    status: 'suspended',
    lastLogin: '3 days ago',
    joined: 'Mar 10, 2026',
  },
  {
    id: 4,
    name: 'Elena Rostova',
    email: 'elena@eventsphere.io',
    avatar: 'ER',
    role: 'Organizer',
    status: 'active',
    lastLogin: '1 day ago',
    joined: 'Apr 05, 2026',
  },
  {
    id: 5,
    name: 'David Kim',
    email: 'david@eventsphere.io',
    avatar: 'DK',
    role: 'Viewer',
    status: 'active',
    lastLogin: '5 hours ago',
    joined: 'May 12, 2026',
  },
];

const roleTone = {
  'Super Admin': 'warning',
  Manager: 'info',
  Staff: 'neutral',
  Organizer: 'success',
  Viewer: 'default',
};

const statusTone = { active: 'success', suspended: 'danger' };

export default function UserManagement() {
  const [userData] = useState(initialUserData);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const { register, reset } = useForm();
  const perPage = 10;

  const filtered = userData.filter(u =>
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );
  
  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const columns = [
    {
      key: 'name',
      header: 'User',
      render: r => (
        <div className="um-user-cell">
          <div className="um-user-avatar">
            {r.avatar}
          </div>
          <div>
            <p className="um-user-name">{r.name}</p>
            <p className="um-user-email">{r.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'role', header: 'Role', render: r => <Badge tone={roleTone[r.role]}>{r.role}</Badge> },
    { key: 'status', header: 'Status', render: r => <Badge tone={statusTone[r.status]}>{r.status}</Badge> },
    { key: 'lastLogin', header: 'Last Login', render: r => <span className="um-meta-text">{r.lastLogin}</span> },
    { key: 'joined', header: 'Joined', render: r => <span className="um-meta-text">{r.joined}</span> },
    {
      key: 'actions',
      header: 'Actions',
      render: r => (
        <div className="um-actions-row">
          <button onClick={() => toast.success(`Password reset sent to ${r.email}`)} className="um-action-btn um-btn-key" title="Reset Password">
            <FiKey size={15} />
          </button>
          <button className="um-action-btn um-btn-edit" title="Edit">
            <FiEdit2 size={15} />
          </button>
          <button onClick={() => toast.error(`${r.name} suspended`)} className="um-action-btn um-btn-suspend" title="Suspend">
            <FiUserX size={15} />
          </button>
          <button className="um-action-btn um-btn-delete" title="Delete">
            <FiTrash2 size={15} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="um-wrapper">
      <div className="um-header-section">
        <PageHeader
          title="User Management"
          subtitle="Manage admins, managers, staff, and organizers"
          breadcrumb={<Breadcrumb items={[{ label: 'Dashboard', to: '/' }, { label: 'Users' }]} />}
          actions={
            <button onClick={() => setCreateOpen(true)} className="um-add-user-btn">
              <FiPlus size={16} /> Add User
            </button>
          }
        />
      </div>

      <div className="um-stats-grid">
        {[
          { label: 'Total Users', val: userData.length, color: 'um-val-white' },
          { label: 'Admins', val: userData.filter(u => u.role === 'Super Admin').length, color: 'um-val-orange' },
          { label: 'Managers', val: userData.filter(u => u.role === 'Manager').length, color: 'um-val-accent' },
          { label: 'Staff', val: userData.filter(u => u.role === 'Staff').length, color: 'um-val-gray' },
          { label: 'Active', val: userData.filter(u => u.status === 'active').length, color: 'um-val-emerald' },
        ].map(s => (
          <div key={s.label} className="um-stat-card">
            <p className="um-stat-label">{s.label}</p>
            <p className={`um-stat-value ${s.color}`}>{s.val}</p>
          </div>
        ))}
      </div>

      <Card>
        <div className="um-search-container">
          <SearchInput value={search} onChange={setSearch} placeholder="Search users by name or email..." />
        </div>
        <div className="um-table-container">
          <DataTable columns={columns} data={paged} />
        </div>
        <div className="um-pagination-container">
          <Pagination page={page} totalPages={totalPages} onPage={setPage} />
        </div>
      </Card>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create User"
        size="md"
      >
        <div className="um-modal-form">
          <div className="um-form-row">
            <Input label="Full Name *" placeholder="John Doe" {...register('name')} />
            <Input label="Email *" type="email" placeholder="john@eventsphere.io" {...register('email')} />
          </div>
          <div className="um-form-row">
            <Input label="Password *" type="password" placeholder="••••••••" {...register('password')} />
            <Select label="Role *" options={[
              { value: 'admin', label: 'Super Admin' },
              { value: 'manager', label: 'Manager' },
              { value: 'staff', label: 'Staff' },
              { value: 'organizer', label: 'Organizer' },
              { value: 'viewer', label: 'Viewer' },
            ]} {...register('role')} />
          </div>
          <Input label="Phone" placeholder="+1-800-000" {...register('phone')} />
          
          <div className="um-modal-footer">
            <Button variant="secondary" onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button onClick={() => { toast.success('User created!'); setCreateOpen(false); reset(); }}>Create User</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}