// ── Stat Cards ───────────────────────────────────────────────────────────────
export const STAT_CARDS = [
  {
    title:      'Total Revenue',
    value:      '₹84,230',
    change:     12.4,
    changeType: 'positive',
    icon:       '💰',
    iconBg:     'bg-amber-50',
  },
  {
    title:      'Active Users',
    value:      '3,291',
    change:     8.1,
    changeType: 'positive',
    icon:       '👤',
    iconBg:     'bg-emerald-50',
  },
  {
    title:      'Bounce Rate',
    value:      '24.6%',
    change:     3.2,
    changeType: 'negative',
    icon:       '↩️',
    iconBg:     'bg-red-50',
  },
  {
    title:      'Avg. Session',
    value:      '4m 18s',
    change:     1.5,
    changeType: 'positive',
    icon:       '⏱',
    iconBg:     'bg-blue-50',
  },
]

// ── Table rows ────────────────────────────────────────────────────────────────
export const INITIAL_ROWS = [
  { name: 'Priya Sharma',  role: 'Admin',  status: 'Active',   revenue: '₹12,400', sessions: 142, trend: [4,6,5,8,7,9,11] },
  { name: 'Arjun Mehta',   role: 'Editor', status: 'Active',   revenue: '₹9,210',  sessions: 98,  trend: [3,5,4,6,5,7,8]  },
  { name: 'Sneha Rao',     role: 'Viewer', status: 'Inactive', revenue: '₹4,050',  sessions: 41,  trend: [2,3,2,4,3,2,3]  },
  { name: 'Vikram Nair',   role: 'Admin',  status: 'Active',   revenue: '₹18,750', sessions: 203, trend: [7,9,8,10,11,13,15] },
  { name: 'Meera Joshi',   role: 'Editor', status: 'Pending',  revenue: '₹6,880',  sessions: 67,  trend: [3,4,5,4,6,5,6]  },
  { name: 'Rohan Gupta',   role: 'Viewer', status: 'Active',   revenue: '₹7,120',  sessions: 89,  trend: [4,3,5,6,5,7,6]  },
  { name: 'Ananya Pillai', role: 'Editor', status: 'Active',   revenue: '₹5,340',  sessions: 54,  trend: [2,4,3,5,4,6,5]  },
  { name: 'Dev Patel',     role: 'Viewer', status: 'Inactive', revenue: '₹2,100',  sessions: 21,  trend: [1,2,1,3,2,1,2]  },
]

// ── Analytics tab data ────────────────────────────────────────────────────────
export const SKILL_DATA = [
  { label: 'React',       pct: 92 },
  { label: 'Tailwind',    pct: 85 },
  { label: 'Node.js',     pct: 76 },
  { label: 'Figma',       pct: 68 },
  { label: 'TypeScript',  pct: 61 },
]

export const CHANNEL_DATA = [
  { label: 'Organic Search', pct: 45, color: '#d4a853' },
  { label: 'Direct Traffic', pct: 28, color: '#2dd4bf' },
  { label: 'Social Media',   pct: 17, color: '#818cf8' },
  { label: 'Referrals',      pct: 10, color: '#f87171' },
]

export const WEEKLY_SESSIONS = [42, 58, 51, 73, 65, 88, 94]
export const WEEK_LABELS     = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// ── History log ───────────────────────────────────────────────────────────────
export const HISTORY_LOG = [
  { date: 'Today, 10:42 AM',    action: 'New member Priya Sharma added to Admin role',   icon: '➕', bg: 'bg-emerald-50', color: 'text-emerald-700' },
  { date: 'Yesterday, 3:15 PM', action: 'Report Q2-2026 exported by Rahul Singh',         icon: '📤', bg: 'bg-blue-50',    color: 'text-blue-700'    },
  { date: 'May 20, 9:00 AM',    action: "Status of Sneha Rao changed to Inactive",        icon: '⚠️', bg: 'bg-amber-50',   color: 'text-amber-700'   },
  { date: 'May 18, 2:30 PM',    action: 'Revenue milestone ₹80k reached',                 icon: '🎯', bg: 'bg-emerald-50', color: 'text-emerald-700' },
  { date: 'May 15, 11:10 AM',   action: 'Vikram Nair promoted to Admin',                  icon: '⬆️', bg: 'bg-blue-50',    color: 'text-blue-700'    },
]

// ── Nav structure ─────────────────────────────────────────────────────────────
export const NAV_SECTIONS = [
  {
    section: 'Main',
    items: [
      { id: 'dashboard', icon: '📊', label: 'Dashboard', count: null },
      { id: 'analytics', icon: '📈', label: 'Analytics', count: null },
      { id: 'projects',  icon: '🗂️', label: 'Projects',  count: 3   },
      { id: 'reports',   icon: '📄', label: 'Reports',   count: null },
    ],
  },
  {
    section: 'Manage',
    items: [
      { id: 'team',     icon: '👥', label: 'Team',     count: null },
      { id: 'clients',  icon: '🤝', label: 'Clients',  count: 7   },
      { id: 'settings', icon: '⚙️', label: 'Settings', count: null },
    ],
  },
]

// ── Style maps ────────────────────────────────────────────────────────────────
export const STATUS_STYLES = {
  Active:   { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  Inactive: { bg: 'bg-red-50',     text: 'text-red-700'     },
  Pending:  { bg: 'bg-amber-50',   text: 'text-amber-700'   },
}

export const ROLE_STYLES = {
  Admin:  { bg: 'bg-blue-50',   text: 'text-blue-700'   },
  Editor: { bg: 'bg-purple-50', text: 'text-purple-700' },
  Viewer: { bg: 'bg-gray-100',  text: 'text-gray-600'   },
}

export const AVATAR_COLORS = [
  '#d97706','#059669','#dc2626','#2563eb','#7c3aed','#0891b2','#db2777','#65a30d',
]
