import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, ClipboardList, Stethoscope,
  Pill, FileText, Bell, Ticket, Package, CreditCard,
  BarChart2, Settings, Bot, Heart, CalendarDays
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/members', icon: Users, label: 'Anggota' },
  { to: '/care-plans', icon: ClipboardList, label: 'Care Plan' },
  { to: '/workspace', icon: Stethoscope, label: 'Care Workspace' },
  { to: '/schedule', icon: CalendarDays, label: 'Jadwal Aktivitas' },
  { to: '/medications', icon: Pill, label: 'Obat-obatan' },
  { to: '/contracts', icon: FileText, label: 'Kontrak Layanan' },
  { to: '/notifications', icon: Bell, label: 'Notifikasi' },
  { to: '/tickets', icon: Ticket, label: 'Tiket & Komplain', badge: 3 },
  { to: '/stock', icon: Package, label: 'Stok', badge: 2, badgeType: 'danger' },
  { to: '/subscriptions', icon: CreditCard, label: 'Langganan' },
  { to: '/reports', icon: BarChart2, label: 'Laporan' },
  { to: '/ai-suite', icon: Bot, label: 'AI Suite' },
  { to: '/settings', icon: Settings, label: 'Pengaturan' },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="flex flex-col h-full" style={{ background: '#714B67', width: 220, minWidth: 220 }}>
      {/* Logo */}
      <div className="flex items-center gap-2 px-4 py-4 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'rgba(255,255,255,0.2)' }}>
          <Heart size={16} color="white" fill="white" />
        </div>
        <div>
          <div className="text-white font-bold text-sm leading-none">KANOPI</div>
          <div className="text-white/60 text-xs mt-0.5">Admin Panel</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-2">
        {navItems.map(({ to, icon: Icon, label, badge, badgeType }) => {
          const isActive = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
          return (
            <NavLink
              key={to}
              to={to}
              className={`sidebar-item flex items-center gap-3 px-4 py-2.5 text-white/80 hover:text-white no-underline ${isActive ? 'active text-white' : ''}`}
              style={{ textDecoration: 'none', borderLeft: isActive ? '3px solid rgba(255,255,255,0.8)' : '3px solid transparent' }}
            >
              <Icon size={16} className="flex-shrink-0" />
              <span className="text-sm flex-1">{label}</span>
              {badge && (
                <span className={`text-xs rounded-full px-1.5 py-0.5 font-bold ${badgeType === 'danger' ? 'bg-red-500 text-white' : 'bg-white/20 text-white'}`}>
                  {badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white text-xs font-bold">A</div>
          <div>
            <div className="text-white text-xs font-medium">Admin Kanopi</div>
            <div className="text-white/50 text-xs">Koordinator</div>
          </div>
        </div>
      </div>
    </div>
  );
}
