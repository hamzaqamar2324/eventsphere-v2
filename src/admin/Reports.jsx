import { useState } from 'react';
import {
  BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { FiDownload, FiPrinter, FiMail } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './Reports.css';

// Mock Data Definitions
const revenueChartData = [
  { month: 'Jan', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 68000 },
  { month: 'Apr', revenue: 85000 },
  { month: 'May', revenue: 94000 },
  { month: 'Jun', revenue: 120000 },
  { month: 'Jul', revenue: 110000 },
  { month: 'Aug', revenue: 135000 },
  { month: 'Sep', revenue: 133000 },
];

const visitorChartData = [
  { day: 'Day 1', visitors: 12400 },
  { day: 'Day 2', visitors: 18600 },
  { day: 'Day 3', visitors: 15300 },
  { day: 'Day 4', visitors: 8020 },
];

const attendees = [
  { name: 'Sarah Jenkins', email: 'sarah.j@example.com', ticket: 'VIP Pass', status: 'checked-in', country: 'United States', registered: '2026-06-12' },
  { name: 'Ahmed Khan', email: 'ahmed.k@techcorp.com', ticket: 'Regular', status: 'registered', country: 'Pakistan', registered: '2026-06-14' },
  { name: 'Elena Rostova', email: 'elena@designhub.io', ticket: 'Speaker', status: 'checked-in', country: 'Germany', registered: '2026-06-10' },
  { name: 'David Miller', email: 'dmiller@cloudnet.org', ticket: 'Exhibitor', status: 'checked-in', country: 'United Kingdom', registered: '2026-06-15' },
  { name: 'Sophia Li', email: 'sophia.li@innovate.cn', ticket: 'Regular', status: 'registered', country: 'China', registered: '2026-06-18' },
];

const booths = [
  { booth: 'B-101', hall: 'Hall A', occupant: 'TechCorp Solutions', price: '$12,000', status: 'Occupied' },
  { booth: 'B-102', hall: 'Hall A', occupant: 'CloudGuard Systems', price: '$10,500', status: 'Occupied' },
  { booth: 'B-201', hall: 'Hall B', occupant: 'Innovate AI Labs', price: '$15,000', status: 'Reserved' },
  { booth: 'B-202', hall: 'Hall B', occupant: 'Available', price: '$9,000', status: 'Vacant' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rep-tooltip">
      <p className="rep-tooltip-label">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="rep-tooltip-item">
          <span className="rep-tooltip-dot" style={{ background: p.color }} />
          <span className="rep-tooltip-text">{p.name}: <strong>{p.value?.toLocaleString()}</strong></span>
        </div>
      ))}
    </div>
  );
};

export default function Reports() {
  const [activeReport, setActiveReport] = useState('revenue');

  const reportTypes = [
    { id: 'revenue', label: 'Revenue' },
    { id: 'attendance', label: 'Attendance' },
    { id: 'registration', label: 'Registration' },
    { id: 'booth', label: 'Booth' },
  ];

  return (
    <div className="rep-page-container">
      <div className="rep-wrapper">
        
        {/* Page Header */}
        <div className="rep-page-header">
          <div>
            <div className="rep-breadcrumb">Dashboard &gt; Reports</div>
            <h1 className="rep-title">Reports</h1>
            <p className="rep-subtitle">Generate and export detailed performance reports</p>
          </div>
          <div className="rep-header-actions">
            <button onClick={() => toast.success('Report emailed successfully!')} className="rep-btn-secondary">
              <FiMail size={14} /> Email Report
            </button>
            <button onClick={() => window.print()} className="rep-btn-secondary">
              <FiPrinter size={14} /> Print
            </button>
            <button onClick={() => toast.success('PDF Export started...')} className="rep-btn-primary">
              <FiDownload size={14} /> Export PDF
            </button>
          </div>
        </div>

        {/* Report type tabs */}
        <div className="rep-tabs-list">
          {reportTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveReport(t.id)}
              className={`rep-tab-btn ${activeReport === t.id ? 'active' : ''}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Revenue Report */}
        {activeReport === 'revenue' && (
          <div className="rep-section">
            <div className="rep-stats-grid">
              {[
                { label: 'Total Revenue', val: '$842,000', change: '+28.4%', up: true },
                { label: 'Ticket Sales', val: '$624,000', change: '+18.2%', up: true },
                { label: 'Sponsorships', val: '$156,000', change: '+42.1%', up: true },
                { label: 'Refunds', val: '$12,400', change: '-8.3%', up: false },
              ].map((s) => (
                <div key={s.label} className="rep-stat-card">
                  <p className="rep-stat-label">{s.label}</p>
                  <p className="rep-stat-val">{s.val}</p>
                  <p className={`rep-stat-change ${s.up ? 'up' : 'down'}`}>{s.change} vs last month</p>
                </div>
              ))}
            </div>
            
            <div className="rep-card">
              <div className="rep-card-header">
                <h2>Monthly Revenue Trend</h2>
              </div>
              <div className="rep-card-body">
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueChartData}>
                    <defs>
                      <linearGradient id="rGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#38BDF8" fill="url(#rGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Attendance Report */}
        {activeReport === 'attendance' && (
          <div className="rep-section">
            <div className="rep-stats-grid">
              {[
                { label: 'Total Attendees', val: '54,320', color: 'text-white' },
                { label: 'Checked In', val: '48,900', color: 'text-emerald-400' },
                { label: 'No Show', val: '5,420', color: 'text-red-400' },
                { label: 'Avg. Stay (hrs)', val: '4.2', color: 'text-cyan-400' },
              ].map((s) => (
                <div key={s.label} className="rep-stat-card">
                  <p className="rep-stat-label">{s.label}</p>
                  <p className={`rep-stat-val ${s.color}`}>{s.val}</p>
                </div>
              ))}
            </div>

            <div className="rep-card">
              <div className="rep-card-header">
                <h2>Daily Visitor Trend</h2>
              </div>
              <div className="rep-card-body">
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={visitorChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                    <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="visitors" name="Visitors" fill="#38BDF8" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {/* Registration & Booth Report Tables */}
        {(activeReport === 'registration' || activeReport === 'booth') && (
          <div className="rep-card">
            <div className="rep-card-header">
              <h2>{activeReport === 'registration' ? 'Registration Report' : 'Booth Report'}</h2>
            </div>
            <div className="rep-card-body p-0">
              <div className="rep-table-container">
                <table className="rep-table">
                  <thead>
                    <tr>
                      {activeReport === 'registration' ? (
                        <>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Ticket</th>
                          <th>Status</th>
                          <th>Country</th>
                          <th>Date</th>
                        </>
                      ) : (
                        <>
                          <th>Booth</th>
                          <th>Hall</th>
                          <th>Occupant</th>
                          <th>Price</th>
                          <th>Status</th>
                        </>
                      )}
                    </tr>
                  </thead>
                  <tbody>
                    {activeReport === 'registration' ? (
                      attendees.map((row, i) => (
                        <tr key={i}>
                          <td className="text-white font-medium">{row.name}</td>
                          <td className="text-gray-400 text-xs">{row.email}</td>
                          <td><span className="rep-badge rep-badge-info">{row.ticket}</span></td>
                          <td>
                            <span className={`rep-badge ${row.status === 'checked-in' ? 'rep-badge-success' : 'rep-badge-neutral'}`}>
                              {row.status}
                            </span>
                          </td>
                          <td className="text-gray-400 text-xs">{row.country}</td>
                          <td className="text-gray-400 text-xs">{row.registered}</td>
                        </tr>
                      ))
                    ) : (
                      booths.map((row, i) => (
                        <tr key={i}>
                          <td className="text-white font-semibold">{row.booth}</td>
                          <td className="text-gray-400 text-xs">{row.hall}</td>
                          <td className="text-white text-sm">{row.occupant}</td>
                          <td className="text-white font-medium text-xs">{row.price}</td>
                          <td>
                            <span className={`rep-badge ${row.status === 'Occupied' ? 'rep-badge-success' : row.status === 'Reserved' ? 'rep-badge-warning' : 'rep-badge-neutral'}`}>
                              {row.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}