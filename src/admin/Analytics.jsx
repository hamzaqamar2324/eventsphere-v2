import { useState } from 'react';
import {
  LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { FiTrendingUp, FiUsers, FiGlobe, FiMonitor } from 'react-icons/fi';
import './Analytics.css';

const COLORS = ['#38BDF8', '#34D399', '#F59E0B', '#6366F1', '#EC4899', '#94A3B8'];

// Mock Data Definitions
const revenueChartData = [
  { month: 'Jan', events: 1200 },
  { month: 'Feb', events: 1900 },
  { month: 'Mar', events: 3000 },
  { month: 'Apr', events: 4800 },
  { month: 'May', events: 5600 },
  { month: 'Jun', events: 7200 },
  { month: 'Jul', events: 8100 },
  { month: 'Aug', events: 9500 },
];

const trafficData = [
  { source: 'Direct Search', value: 45 },
  { source: 'Social Media', value: 25 },
  { source: 'Email Campaigns', value: 18 },
  { source: 'Referral Links', value: 12 },
];

const categoryData = [
  { name: 'Technology', value: 40 },
  { name: 'Design', value: 25 },
  { name: 'Business', value: 20 },
  { name: 'Marketing', value: 15 },
];

const deviceData = [
  { name: 'Desktop', value: 58 },
  { name: 'Mobile', value: 34 },
  { name: 'Tablet', value: 8 },
];

const topCountries = [
  { country: 'United States', visitors: 18400, flag: '🇺🇸' },
  { country: 'UAE', visitors: 12800, flag: '🇦🇪' },
  { country: 'United Kingdom', visitors: 9200, flag: '🇬🇧' },
  { country: 'India', visitors: 8400, flag: '🇮🇳' },
  { country: 'Germany', visitors: 6800, flag: '🇩🇪' },
  { country: 'Singapore', visitors: 5200, flag: '🇸🇬' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="ana-tooltip">
      <p className="ana-tooltip-label">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="ana-tooltip-item">
          <span className="ana-tooltip-dot" style={{ background: p.color }} />
          <span className="ana-tooltip-text">{p.name}: <strong>{p.value?.toLocaleString()}</strong></span>
        </div>
      ))}
    </div>
  );
};

export default function Analytics() {
  return (
    <div className="ana-page-container">
      <div className="ana-wrapper">
        
        {/* Page Header */}
        <div className="ana-page-header">
          <div>
            <div className="ana-breadcrumb">Dashboard &gt; Analytics</div>
            <h1 className="ana-title">Analytics</h1>
            <p className="ana-subtitle">Deep insights, visitor trends, and performance metrics</p>
          </div>
        </div>

        {/* KPI Row */}
        <div className="ana-stats-grid">
          {[
            { label: 'Total Visitors', val: '92,400', icon: FiUsers, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
            { label: 'Conversion Rate', val: '58.7%', icon: FiTrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
            { label: 'Countries', val: '48', icon: FiGlobe, color: 'text-orange-400', bg: 'bg-orange-500/10' },
            { label: 'Avg. Session', val: '4m 12s', icon: FiMonitor, color: 'text-pink-400', bg: 'bg-pink-500/10' },
          ].map(s => {
            const IconComponent = s.icon;
            return (
              <div key={s.label} className="ana-stat-card">
                <div className={`ana-stat-icon-box ${s.bg}`}>
                  <IconComponent size={18} className={s.color} />
                </div>
                <div>
                  <p className="ana-stat-label">{s.label}</p>
                  <p className="ana-stat-val">{s.val}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Charts Row 1 */}
        <div className="ana-grid-2">
          <div className="ana-card">
            <div className="ana-card-header">
              <h2>Visitor Trend</h2>
              <p>Monthly breakdown</p>
            </div>
            <div className="ana-card-body">
              <ResponsiveContainer width="100%" height={240}>
                <LineChart data={revenueChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                  <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="events" name="Events" stroke="#38BDF8" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="ana-card">
            <div className="ana-card-header">
              <h2>Traffic Sources</h2>
              <p>Where visitors come from</p>
            </div>
            <div className="ana-card-body">
              <div className="ana-progress-list">
                {trafficData.map((t, i) => (
                  <div key={t.source} className="ana-progress-item">
                    <span className="ana-progress-label">{t.source}</span>
                    <div className="ana-progress-track">
                      <div
                        className="ana-progress-fill"
                        style={{ width: `${t.value}%`, background: COLORS[i] }}
                      />
                    </div>
                    <span className="ana-progress-val">{t.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Charts Row 2 */}
        <div className="ana-grid-3">
          <div className="ana-card">
            <div className="ana-card-header">
              <h2>Event Categories</h2>
              <p>Popularity</p>
            </div>
            <div className="ana-card-body">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={categoryData} cx="50%" cy="50%" outerRadius={80} paddingAngle={4} dataKey="value">
                    {categoryData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="ana-card">
            <div className="ana-card-header">
              <h2>Device Breakdown</h2>
              <p>Platform distribution</p>
            </div>
            <div className="ana-card-body">
              <div className="ana-space-y">
                {deviceData.map((d, i) => (
                  <div key={d.name}>
                    <div className="ana-device-header">
                      <span className="text-gray-400">{d.name}</span>
                      <span className="text-white font-semibold">{d.value}%</span>
                    </div>
                    <div className="ana-progress-track">
                      <div
                        className="ana-progress-fill"
                        style={{ width: `${d.value}%`, background: COLORS[i] }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="ana-card">
            <div className="ana-card-header">
              <h2>Top Countries</h2>
              <p>Visitor origin</p>
            </div>
            <div className="ana-card-body country-body">
              {topCountries.map((c) => (
                <div key={c.country} className="ana-country-row">
                  <div className="ana-country-info">
                    <span className="ana-country-flag">{c.flag}</span>
                    <span className="ana-country-name">{c.country}</span>
                  </div>
                  <div className="ana-country-stats">
                    <div className="ana-country-track">
                      <div
                        className="ana-country-fill"
                        style={{ width: `${(c.visitors / 18400) * 100}%` }}
                      />
                    </div>
                    <span className="ana-country-val">{c.visitors.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}