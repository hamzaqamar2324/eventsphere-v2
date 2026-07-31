import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiTrendingUp, FiTrendingDown, FiArrowUpRight } from 'react-icons/fi';
import { useCountUp } from '@/hooks/useCountUp';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

import { Card, CardHeader, CardBody, Badge } from '@/components/ui';
import './Dashboard.css';

const COLORS = ['#38BDF8', '#34D399', '#F59E0B', '#6366F1', '#EC4899', '#94A3B8'];

// Mock datasets for dashboard charts and metrics to prevent reference errors
const statsData = [
  { id: 1, label: 'Total Revenue', value: 48500, trend: 'up', change: 12.4, isCurrency: true, color: 'text-sky-400' },
  { id: 2, label: 'Total Attendees', value: 1420, trend: 'up', change: 8.1, isCurrency: false, color: 'text-emerald-400' },
  { id: 3, label: 'Active Events', value: 38, trend: 'up', change: 4.3, isCurrency: false, color: 'text-amber-400' },
  { id: 4, label: 'Conversion Rate', value: 24.6, trend: 'down', change: 1.2, isCurrency: false, color: 'text-indigo-400' },
];

const revenueChartData = [
  { month: 'Jan', revenue: 12000, events: 5 },
  { month: 'Feb', revenue: 19000, events: 8 },
  { month: 'Mar', revenue: 15000, events: 6 },
  { month: 'Apr', revenue: 28000, events: 12 },
  { month: 'May', revenue: 34000, events: 15 },
  { month: 'Jun', revenue: 48500, events: 18 },
];

const categoryData = [
  { name: 'Technology', value: 45 },
  { name: 'Business', value: 25 },
  { name: 'Design', value: 15 },
  { name: 'Marketing', value: 15 },
];

const visitorChartData = [
  { day: 'Mon', visitors: 240 },
  { day: 'Tue', visitors: 380 },
  { day: 'Wed', visitors: 320 },
  { day: 'Thu', visitors: 450 },
  { day: 'Fri', visitors: 580 },
  { day: 'Sat', visitors: 700 },
  { day: 'Sun', visitors: 620 },
];

const deviceData = [
  { name: 'Desktop', value: 65 },
  { name: 'Mobile', value: 25 },
  { name: 'Tablet', value: 10 },
];

const events = [
  { id: 1, name: 'Tech Expo 2026', date: '2026-06-15', status: 'active', banner: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=100&auto=format&fit=crop&q=60' },
  { id: 2, name: 'React Developers Meetup', date: '2026-06-20', status: 'upcoming', banner: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=100&auto=format&fit=crop&q=60' },
  { id: 3, name: 'AI & Future Summit', date: '2026-06-28', status: 'upcoming', banner: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=100&auto=format&fit=crop&q=60' },
  { id: 4, name: 'UI/UX Masterclass', date: '2026-05-10', status: 'completed', banner: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=100&auto=format&fit=crop&q=60' },
  { id: 5, name: 'Cloud Computing BootCamp', date: '2026-05-02', status: 'completed', banner: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=100&auto=format&fit=crop&q=60' },
];

function StatCard({ stat, index }) {
  const { ref, value } = useCountUp(stat.value, 1400);

  const display = stat.isCurrency
    ? '$' + (value >= 1000 ? (value / 1000).toFixed(0) + 'K' : value.toFixed(0))
    : value >= 1000
    ? (value / 1000).toFixed(1) + 'K'
    : Math.floor(value).toLocaleString();

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="dashboard-stat-card"
    >
      <div className="dashboard-stat-header">
        <span className="dashboard-stat-label">{stat.label}</span>
        <span
          className={`dashboard-trend-badge ${
            stat.trend === 'up' ? 'trend-up' : 'trend-down'
          }`}
        >
          {stat.trend === 'up' ? <FiTrendingUp size={10} /> : <FiTrendingDown size={10} />}
          {Math.abs(stat.change)}%
        </span>
      </div>
      <div className={`dashboard-stat-value ${stat.color}`}>
        {display}
      </div>
      <p className="dashboard-stat-sub">vs. last month</p>
    </motion.div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="dashboard-tooltip-box">
      <p className="dashboard-tooltip-label">{label}</p>
      {payload.map((p, i) => (
        <div key={i} className="dashboard-tooltip-item">
          <span className="dashboard-tooltip-dot" style={{ background: p.color }} />
          <span className="dashboard-tooltip-text">
            {p.name}: <strong>{typeof p.value === 'number' && p.value > 999 ? '$' + (p.value / 1000).toFixed(0) + 'K' : p.value}</strong>
          </span>
        </div>
      ))}
    </div>
  );
};

export default function Dashboard() {
  return (
    <div className="dashboard-wrapper">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="dashboard-welcome-container"
      >
        <div className="dashboard-welcome-row">
          <div>
            <h1 className="dashboard-welcome-title">
              Welcome back, Admin
            </h1>
            <p className="dashboard-welcome-subtitle">
              Here's what's happening with EventSphere today.
            </p>
          </div>
          <div className="dashboard-action-wrapper">
            <a href="/events/create" className="dashboard-new-event-btn">
              <FiArrowUpRight size={16} />
              New Event
            </a>
          </div>
        </div>
      </motion.div>

      {/* Stat Cards Grid */}
      <div className="dashboard-stats-grid">
        {statsData.map((s, i) => (
          <StatCard key={s.id} stat={s} index={i} />
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="dashboard-charts-row-1">
        {/* Revenue */}
        <div className="dashboard-revenue-col">
          <Card>
            <CardHeader title="Revenue & Events" subtitle="Monthly performance" />
            <CardBody>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={revenueChartData}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#38BDF8" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#38BDF8" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                  <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#38BDF8" fill="url(#revGrad)" strokeWidth={2} />
                  <Bar dataKey="events" name="Events" fill="#34D39940" />
                </AreaChart>
              </ResponsiveContainer>
            </CardBody>
          </Card>
        </div>

        {/* Category Pie */}
        <Card>
          <CardHeader title="Event Categories" subtitle="Distribution" />
          <CardBody>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={categoryData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} paddingAngle={4} dataKey="value">
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="dashboard-category-grid">
              {categoryData.map((d, i) => (
                <div key={d.name} className="dashboard-category-item">
                  <span className="dashboard-category-dot" style={{ background: COLORS[i] }} />
                  <span className="dashboard-category-text">{d.name}</span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="dashboard-charts-row-2">
        {/* Visitor Bar */}
        <Card>
          <CardHeader title="Daily Visitors" subtitle="This week" />
          <CardBody>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={visitorChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                <XAxis dataKey="day" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="visitors" name="Visitors" fill="#38BDF8" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardBody>
        </Card>

        {/* Device Donut */}
        <Card>
          <CardHeader title="Device Analytics" subtitle="Traffic breakdown" />
          <CardBody>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={deviceData} cx="50%" cy="50%" innerRadius={35} outerRadius={60} paddingAngle={4} dataKey="value">
                  {deviceData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="dashboard-device-list">
              {deviceData.map((d, i) => (
                <div key={d.name} className="dashboard-device-row">
                  <div className="dashboard-device-info">
                    <span className="dashboard-device-dot" style={{ background: COLORS[i] }} />
                    <span className="dashboard-device-name">{d.name}</span>
                  </div>
                  <div className="dashboard-device-bar-wrap">
                    <div className="dashboard-device-track">
                      <div className="dashboard-device-fill" style={{ width: `${d.value}%`, background: COLORS[i] }} />
                    </div>
                    <span className="dashboard-device-val">{d.value}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        {/* Recent Events */}
        <Card>
          <CardHeader title="Recent Events" subtitle="Last 5" />
          <CardBody className="dashboard-recent-body">
            {events.slice(0, 5).map((ev) => (
              <div key={ev.id} className="dashboard-event-row">
                <img src={ev.banner} alt="" className="dashboard-event-img" />
                <div className="dashboard-event-info">
                  <p className="dashboard-event-name">{ev.name}</p>
                  <p className="dashboard-event-date">{ev.date}</p>
                </div>
                <Badge
                  tone={ev.status === 'active' ? 'success' : ev.status === 'upcoming' ? 'info' : 'neutral'}
                >
                  {ev.status}
                </Badge>
              </div>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}