// ---------- STATS ----------
export const statsData = [
  { id: 1, label: 'Total Users', value: 14280, change: 12.4, trend: 'up', color: 'text-accent' },
  { id: 2, label: 'Total Events', value: 342, change: 8.2, trend: 'up', color: 'text-emerald-400' },
  { id: 3, label: 'Active Events', value: 28, change: 3.1, trend: 'up', color: 'text-accent-sky' },
  { id: 4, label: 'Completed Events', value: 289, change: -2.1, trend: 'down', color: 'text-gray-400' },
  { id: 5, label: 'Upcoming Events', value: 25, change: 18.5, trend: 'up', color: 'text-orange-400' },
  { id: 6, label: 'Exhibitors', value: 1842, change: 6.7, trend: 'up', color: 'text-purple-400' },
  { id: 7, label: 'Visitors', value: 92400, change: 22.1, trend: 'up', color: 'text-teal-400' },
  { id: 8, label: 'Registered Attendees', value: 54320, change: 15.8, trend: 'up', color: 'text-accent' },
  { id: 9, label: 'Speakers', value: 186, change: 9.3, trend: 'up', color: 'text-pink-400' },
  { id: 10, label: 'Revenue', value: 842000, change: 28.4, isCurrency: true, trend: 'up', color: 'text-emerald-400' },
  { id: 11, label: 'Tickets Sold', value: 48200, change: 17.2, trend: 'up', color: 'text-accent-sky' },
  { id: 12, label: 'Sponsors', value: 94, change: 5.6, trend: 'up', color: 'text-orange-400' },
];

// ---------- EVENTS ----------
export const events = [
  {
    id: 1,
    name: 'Global Tech Summit 2026',
    category: 'Technology',
    organizer: 'TechEvents Inc.',
    venue: 'Dubai World Trade Centre',
    date: '2026-03-15',
    status: 'active',
    ticketsSold: 4200,
    capacity: 5000,
    revenue: 210000,
    banner: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?w=400',
  },
  {
    id: 2,
    name: 'MedExpo International',
    category: 'Healthcare',
    organizer: 'HealthBridge',
    venue: 'Singapore Expo',
    date: '2026-04-22',
    status: 'upcoming',
    ticketsSold: 1800,
    capacity: 3000,
    revenue: 90000,
    banner: 'https://images.pexels.com/photos/3760070/pexels-photo-3760070.jpeg?w=400',
  },
  {
    id: 3,
    name: 'Design World Expo',
    category: 'Design',
    organizer: 'CreativeHub',
    venue: 'Milan Convention Center',
    date: '2026-05-10',
    status: 'upcoming',
    ticketsSold: 2100,
    capacity: 4000,
    revenue: 142000,
    banner: 'https://images.pexels.com/photos/196667/pexels-photo-196667.jpeg?w=400',
  },
  {
    id: 4,
    name: 'AI & Innovation Forum',
    category: 'Technology',
    organizer: 'FutureLabs',
    venue: 'London ExCeL',
    date: '2026-02-01',
    status: 'completed',
    ticketsSold: 5000,
    capacity: 5000,
    revenue: 375000,
    banner: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?w=400',
  },
  {
    id: 5,
    name: 'Green Future Summit',
    category: 'Environment',
    organizer: 'EcoAlliance',
    venue: 'Amsterdam RAI',
    date: '2026-06-20',
    status: 'upcoming',
    ticketsSold: 820,
    capacity: 2000,
    revenue: 41000,
    banner: 'https://images.pexels.com/photos/1072179/pexels-photo-1072179.jpeg?w=400',
  },
];

// ---------- EXHIBITORS ----------
export const exhibitors = [
  { id: 1, company: 'TechNova Systems', owner: 'Arjun Mehta', email: 'arjun@technova.com', phone: '+1-800-234', category: 'Technology', status: 'approved', boothSize: '9x6', payment: 'paid', logo: 'TN' },
  { id: 2, company: 'MedPlus Devices', owner: 'Li Wei', email: 'li@medplus.com', phone: '+65-321', category: 'Healthcare', status: 'pending', boothSize: '6x6', payment: 'pending', logo: 'MP' },
  { id: 3, company: 'Green Innovations', owner: 'Emma Brown', email: 'emma@greeninno.com', phone: '+44-567', category: 'Environment', status: 'approved', boothSize: '12x9', payment: 'paid', logo: 'GI' },
  { id: 4, company: 'AutoDrive Corp', owner: 'Carlos Rivera', email: 'carlos@autodrive.com', phone: '+52-789', category: 'Automotive', status: 'rejected', boothSize: '9x9', payment: 'unpaid', logo: 'AD' },
  { id: 5, company: 'CloudNest', owner: 'Priya Singh', email: 'priya@cloudnest.io', phone: '+91-456', category: 'Technology', status: 'approved', boothSize: '6x3', payment: 'paid', logo: 'CN' },
];

// ---------- ATTENDEES ----------
export const attendees = [
  { id: 1, name: 'James Carter', email: 'j.carter@email.com', phone: '+1-555-001', country: 'USA', ticket: 'VIP', status: 'checked-in', payment: 'paid', registered: '2026-01-10', avatar: 'JC' },
  { id: 2, name: 'Yuki Tanaka', email: 'yuki@mail.jp', phone: '+81-555-002', country: 'Japan', ticket: 'Regular', status: 'registered', payment: 'paid', registered: '2026-01-12', avatar: 'YT' },
  { id: 3, name: 'Fatima Al-Hassan', email: 'fatima@email.ae', phone: '+971-555-003', country: 'UAE', ticket: 'Student', status: 'registered', payment: 'paid', registered: '2026-01-14', avatar: 'FA' },
  { id: 4, name: 'Oliver Smith', email: 'oliver@email.uk', phone: '+44-555-004', country: 'UK', ticket: 'VIP', status: 'checked-out', payment: 'paid', registered: '2026-01-08', avatar: 'OS' },
  { id: 5, name: 'Ana Rodrigues', email: 'ana@email.br', phone: '+55-555-005', country: 'Brazil', ticket: 'Regular', status: 'no-show', payment: 'paid', registered: '2026-01-16', avatar: 'AR' },
];

// ---------- SESSIONS ----------
export const sessions = [
  { id: 1, title: 'Keynote: The Future of AI', speaker: 'Dr. Sarah Chen', room: 'Main Hall', date: '2026-03-15', time: '09:00', duration: '60 min', type: 'Keynote', capacity: 2000, enrolled: 1820, status: 'scheduled' },
  { id: 2, title: 'Building Scalable Cloud', speaker: 'Mark Johnson', room: 'Hall B', date: '2026-03-15', time: '11:00', duration: '90 min', type: 'Workshop', capacity: 200, enrolled: 198, status: 'scheduled' },
  { id: 3, title: 'UI/UX in 2026', speaker: 'Emma Brown', room: 'Hall C', date: '2026-03-15', time: '14:00', duration: '60 min', type: 'Seminar', capacity: 300, enrolled: 245, status: 'live' },
  { id: 4, title: 'Networking Lunch & Panel', speaker: 'Multiple', room: 'Lobby', date: '2026-03-15', time: '12:30', duration: '90 min', type: 'Networking', capacity: 500, enrolled: 412, status: 'completed' },
  { id: 5, title: 'Quantum Computing Basics', speaker: 'Prof. Ravi Kumar', room: 'Hall A', date: '2026-03-16', time: '10:00', duration: '120 min', type: 'Workshop', capacity: 150, enrolled: 140, status: 'scheduled' },
];

// ---------- SPEAKERS ----------
export const speakers = [
  { id: 1, name: 'Dr. Sarah Chen', designation: 'Chief AI Officer', company: 'DeepLogic', topics: 'AI, ML, Data Science', sessions: 3, rating: 4.9, status: 'confirmed', avatar: 'SC' },
  { id: 2, name: 'Mark Johnson', designation: 'Cloud Architect', company: 'AzureWave', topics: 'Cloud, DevOps', sessions: 2, rating: 4.7, status: 'confirmed', avatar: 'MJ' },
  { id: 3, name: 'Emma Brown', designation: 'Lead Designer', company: 'StudioX', topics: 'UX/UI, Design Systems', sessions: 1, rating: 4.8, status: 'confirmed', avatar: 'EB' },
  { id: 4, name: 'Prof. Ravi Kumar', designation: 'Quantum Researcher', company: 'MIT', topics: 'Quantum, Physics', sessions: 2, rating: 4.9, status: 'pending', avatar: 'RK' },
  { id: 5, name: 'Carlos Rivera', designation: 'CTO', company: 'AutoDrive', topics: 'Automotive Tech, EVs', sessions: 1, rating: 4.5, status: 'invited', avatar: 'CR' },
];

// ---------- USERS ----------
export const users = [
  { id: 1, name: 'Admin User', email: 'admin@eventsphere.io', role: 'Super Admin', status: 'active', joined: '2024-01-01', lastLogin: '2026-07-24', avatar: 'AD' },
  { id: 2, name: 'Sarah Manager', email: 'sarah@eventsphere.io', role: 'Manager', status: 'active', joined: '2024-03-15', lastLogin: '2026-07-23', avatar: 'SM' },
  { id: 3, name: 'John Staff', email: 'john@eventsphere.io', role: 'Staff', status: 'active', joined: '2024-06-01', lastLogin: '2026-07-22', avatar: 'JS' },
  { id: 4, name: 'Emma Organizer', email: 'emma@eventsphere.io', role: 'Organizer', status: 'suspended', joined: '2025-01-20', lastLogin: '2026-06-10', avatar: 'EO' },
  { id: 5, name: 'Demo Viewer', email: 'demo@eventsphere.io', role: 'Viewer', status: 'active', joined: '2025-08-10', lastLogin: '2026-07-20', avatar: 'DV' },
];

// ---------- ACTIVITY LOGS ----------
export const activityLogs = [
  { id: 1, user: 'Admin User', action: 'Published Event', target: 'Global Tech Summit 2026', ip: '192.168.1.1', browser: 'Chrome', os: 'Windows 11', time: '2026-07-24 10:32', type: 'create' },
  { id: 2, user: 'Sarah Manager', action: 'Approved Exhibitor', target: 'TechNova Systems', ip: '10.0.0.5', browser: 'Safari', os: 'macOS', time: '2026-07-24 09:15', type: 'update' },
  { id: 3, user: 'Admin User', action: 'Deleted Session', target: 'Panel Discussion v1', ip: '192.168.1.1', browser: 'Chrome', os: 'Windows 11', time: '2026-07-23 18:44', type: 'delete' },
  { id: 4, user: 'John Staff', action: 'Checked-in Attendee', target: 'James Carter', ip: '10.0.0.12', browser: 'Firefox', os: 'Ubuntu', time: '2026-07-23 11:00', type: 'update' },
  { id: 5, user: 'Admin User', action: 'Updated Settings', target: 'Email SMTP Config', ip: '192.168.1.1', browser: 'Chrome', os: 'Windows 11', time: '2026-07-22 14:30', type: 'settings' },
];

// ---------- CHART DATA ----------
export const revenueChartData = [
  { month: 'Jan', revenue: 42000, events: 8 },
  { month: 'Feb', revenue: 58000, events: 12 },
  { month: 'Mar', revenue: 75000, events: 18 },
  { month: 'Apr', revenue: 61000, events: 14 },
  { month: 'May', revenue: 92000, events: 24 },
  { month: 'Jun', revenue: 84000, events: 20 },
  { month: 'Jul', revenue: 110000, events: 28 },
];

export const visitorChartData = [
  { day: 'Mon', visitors: 1240 },
  { day: 'Tue', visitors: 1820 },
  { day: 'Wed', visitors: 1540 },
  { day: 'Thu', visitors: 2100 },
  { day: 'Fri', visitors: 2800 },
  { day: 'Sat', visitors: 3200 },
  { day: 'Sun', visitors: 2400 },
];

export const categoryData = [
  { name: 'Technology', value: 38 },
  { name: 'Healthcare', value: 22 },
  { name: 'Design', value: 15 },
  { name: 'Finance', value: 12 },
  { name: 'Environment', value: 8 },
  { name: 'Other', value: 5 },
];

export const deviceData = [
  { name: 'Desktop', value: 48 },
  { name: 'Mobile', value: 36 },
  { name: 'Tablet', value: 16 },
];

export const trafficData = [
  { source: 'Organic Search', value: 42 },
  { source: 'Direct', value: 28 },
  { source: 'Social Media', value: 18 },
  { source: 'Email', value: 8 },
  { source: 'Referral', value: 4 },
];
