import { useState } from 'react';
import { FiFilter, FiDownload, FiTrash2, FiEdit2, FiPlus, FiSettings } from 'react-icons/fi';
import { Card, PageHeader, Breadcrumb, Badge, Button, SearchInput } from '@/components/ui';
import './ActivityLogs.css';

// Mock Data Definition
const initialActivityLogs = [
  {
    id: 1,
    user: 'Alex Rivera',
    action: 'created new event',
    target: 'Global Tech Summit 2026',
    time: '10 mins ago',
    ip: '192.168.1.45',
    browser: 'Chrome',
    os: 'macOS',
    type: 'create',
  },
  {
    id: 2,
    user: 'Sarah Chen',
    action: 'updated booth details',
    target: 'Hall A - Booth #12',
    time: '25 mins ago',
    ip: '10.0.0.12',
    browser: 'Firefox',
    os: 'Windows',
    type: 'update',
  },
  {
    id: 3,
    user: 'Michael Vance',
    action: 'deleted attendee record',
    target: 'John Doe (#ATT-890)',
    time: '1 hour ago',
    ip: '172.16.0.8',
    browser: 'Safari',
    os: 'macOS',
    type: 'delete',
  },
  {
    id: 4,
    user: 'System Admin',
    action: 'updated system settings',
    target: 'Payment Gateway API',
    time: '3 hours ago',
    ip: '127.0.0.1',
    browser: 'Chrome',
    os: 'Linux',
    type: 'settings',
  },
  {
    id: 5,
    user: 'Elena Rostova',
    action: 'updated speaker profile',
    target: 'Dr. Sarah Chen',
    time: '5 hours ago',
    ip: '192.168.1.88',
    browser: 'Edge',
    os: 'Windows',
    type: 'update',
  },
];

const typeTone = {
  create: 'success',
  update: 'info',
  delete: 'danger',
  settings: 'warning',
};

const typeIcon = {
  create: FiPlus,
  update: FiEdit2,
  delete: FiTrash2,
  settings: FiSettings,
};

export default function ActivityLogs() {
  const [activityLogs] = useState(initialActivityLogs);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;

  const filtered = activityLogs.filter(l =>
    l.user.toLowerCase().includes(search.toLowerCase()) ||
    l.action.toLowerCase().includes(search.toLowerCase()) ||
    l.target.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filtered.length / perPage) || 1;
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <PageHeader
        title="Activity Logs"
        subtitle="Complete audit trail of every action performed in the system"
        breadcrumb={<Breadcrumb items={[{ label: 'Dashboard', to: '/' }, { label: 'Activity Logs' }]} />}
        actions={
          <Button variant="secondary" size="sm">
            <FiDownload size={14} /> Export Audit Trail
          </Button>
        }
      />

      <Card>
        <div className="flex items-center justify-between p-5 pb-4 border-b border-white/5">
          <SearchInput value={search} onChange={setSearch} placeholder="Search logs..." />
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm">
              <FiFilter size={14} /> Filter
            </Button>
          </div>
        </div>

        <div className="divide-y divide-white/5">
          {paged.map((log) => {
            const Icon = typeIcon[log.type] || FiEdit2;
            return (
              <div key={log.id} className="flex items-start gap-4 p-4 hover:bg-white/[0.02] transition">
                <div className={`mt-0.5 w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  log.type === 'create' ? 'bg-emerald-500/15 text-emerald-400' :
                  log.type === 'update' ? 'bg-accent/15 text-accent' :
                  log.type === 'delete' ? 'bg-red-500/15 text-red-400' :
                  'bg-orange-500/15 text-orange-400'
                }`}>
                  <Icon size={15} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-sm font-medium text-white">{log.user}</span>
                    <span className="text-xs text-gray-500">{log.action}</span>
                    <span className="text-xs text-accent">{log.target}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 mt-1">
                    <span className="text-[10px] text-gray-600">{log.time}</span>
                    <span className="text-[10px] text-gray-600">IP: {log.ip}</span>
                    <span className="text-[10px] text-gray-600">{log.browser} / {log.os}</span>
                  </div>
                </div>
                <Badge tone={typeTone[log.type]}>{log.type}</Badge>
              </div>
            );
          })}

          {paged.length === 0 && (
            <div className="py-12 text-center text-sm text-gray-500">No logs found</div>
          )}
        </div>

        {/* Pagination inside card */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-white/5">
          <span className="text-xs text-gray-500">Page {page} of {totalPages}</span>
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`min-w-[32px] h-8 rounded-lg text-xs font-medium transition ${
                  p === page ? 'bg-accent text-navy-bg' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}