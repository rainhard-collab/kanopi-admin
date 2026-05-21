import { useState } from 'react';
import { Users, Stethoscope, AlertTriangle, Star, Package, Clock, CheckCircle, TrendingUp, Activity, MessageSquare, ThumbsUp, Zap } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { patients, workspaceSessions, tickets, stockItems } from '../data/mockData';

const StatCard = ({ icon: Icon, label, value, sub, color, onClick }) => (
  <div className="stat-card bg-white rounded-lg p-4 border border-gray-100 cursor-pointer" onClick={onClick}>
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs text-gray-500 font-medium uppercase tracking-wide mb-1">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-1">{sub}</p>}
      </div>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: color + '20' }}>
        <Icon size={20} style={{ color }} />
      </div>
    </div>
  </div>
);

const kpiCards = [
  { icon: Clock, label: 'Rata-rata Response Time Tiket', value: '2j 15m', sub: 'Bulan ini', color: '#17a2b8' },
  { icon: CheckCircle, label: 'Kepatuhan Obat Rata-rata', value: '87%', sub: 'Semua pasien aktif', color: '#28a745' },
  { icon: Activity, label: 'Sesi Selesai Tepat Waktu', value: '94%', sub: '32 dari 34 sesi', color: '#714B67' },
  { icon: ThumbsUp, label: 'Kepuasan NOK', value: '4.2 / 5', sub: 'Rata-rata rating bulan ini', color: '#ffc107' },
  { icon: AlertTriangle, label: 'Insiden Bulan Ini', value: '3', sub: '1 sedang ditangani', color: '#dc3545' },
  { icon: TrendingUp, label: 'Konversi Trial → Subscribe', value: '67%', sub: '4 dari 6 trial terkonversi', color: '#28a745' },
];

const centerData = [
  { center: 'Jakarta Selatan', clients: 2, cg: 1, sesi: 2, alerts: 1 },
  { center: 'Jakarta Timur', clients: 1, cg: 1, sesi: 1, alerts: 0 },
  { center: 'Jakarta Utara', clients: 1, cg: 1, sesi: 1, alerts: 0 },
  { center: 'Depok', clients: 2, cg: 1, sesi: 1, alerts: 1 },
  { center: 'Tangerang', clients: 1, cg: 1, sesi: 0, alerts: 0 },
  { center: 'Bekasi', clients: 1, cg: 1, sesi: 1, alerts: 0 },
];

export default function Dashboard() {
  const [dashTab, setDashTab] = useState('Homecare');

  const active = patients.filter(p => p.status === 'active').length;
  const trial = patients.filter(p => p.status === 'trial').length;
  const activeSession = workspaceSessions.filter(s => s.status === 'active').length;
  const openTickets = tickets.filter(t => t.status === 'open').length;
  const criticalStock = stockItems.filter(s => s.status === 'critical').length;
  const alerts = workspaceSessions.reduce((a, s) => a + s.alerts, 0);

  const recentActivities = [
    { time: '12:05', msg: 'Vital BP Budi Santoso: 165/95 mmHg — melewati threshold', type: 'alert' },
    { time: '11:30', msg: 'Nurul Aini menyelesaikan pemberian obat Ratna Kumalasari', type: 'ok' },
    { time: '11:00', msg: 'Daily AI Summary tersedia untuk Sri Mulyani Handayani', type: 'info' },
    { time: '10:45', msg: 'Dewi Pratiwi input mood & makan siang Sari Dewi Wulandari', type: 'ok' },
    { time: '10:05', msg: 'Tiket baru: Data vital tidak muncul di NOK App (Sari Dewi)', type: 'ticket' },
    { time: '09:30', msg: 'Stok Metformin Sari Dewi Wulandari kritis — tersisa 3 tablet', type: 'alert' },
    { time: '08:00', msg: 'Ahmad Maulana mulai sesi visit Agus Supriyono', type: 'info' },
    { time: '07:00', msg: 'Fitri Handayani mulai shift pagi — 2 pasien aktif', type: 'ok' },
  ];

  const DASH_TABS = ['Homecare', 'KPI', 'Operasional'];

  return (
    <div>
      <PageHeader breadcrumb={['Dashboard', 'Overview']}
        actions={
          <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
            {DASH_TABS.map(t => (
              <button key={t} onClick={() => setDashTab(t)}
                className="px-4 py-1.5 text-xs font-medium rounded-md transition-colors"
                style={dashTab === t ? { background: '#714B67', color: 'white' } : { color: '#666' }}>
                {t}
              </button>
            ))}
          </div>
        }
      />

      {/* ── HOMECARE TAB ─────────────────────────────────────────── */}
      {dashTab === 'Homecare' && (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <StatCard icon={Users} label="Klien Aktif" value={active} sub={`+${trial} trial`} color="#714B67" />
            <StatCard icon={Stethoscope} label="Sesi Berjalan" value={activeSession} sub="dari 6 terjadwal" color="#17a2b8" />
            <StatCard icon={AlertTriangle} label="Alert Aktif" value={alerts} sub={`${criticalStock} stok kritis`} color="#dc3545" />
            <StatCard icon={Star} label="Tiket Terbuka" value={openTickets} sub="perlu tindakan CS" color="#ffc107" />
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-white rounded-lg border border-gray-100">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-semibold text-gray-700 text-sm">Sesi Aktif Hari Ini</h3>
                <a href="#/workspace" className="text-xs" style={{ color: '#714B67' }}>Lihat semua →</a>
              </div>
              <table className="odoo-table">
                <thead>
                  <tr><th>Pasien</th><th>Caregiver</th><th>Tipe</th><th>Vital</th><th>Obat</th><th>Makan</th><th>Alert</th></tr>
                </thead>
                <tbody>
                  {workspaceSessions.filter(s => s.status === 'active').map(s => (
                    <tr key={s.id}>
                      <td className="font-medium text-gray-800">{s.patientName}</td>
                      <td className="text-gray-600">{s.caregiver}</td>
                      <td><span className={`badge ${s.type === 'Live-In' ? 'badge-purple' : 'badge-blue'}`}>{s.type}</span></td>
                      <td><span className={s.vitalsDone ? 'text-green-600' : 'text-gray-400'}>{s.vitalsDone ? '✓' : '–'}</span></td>
                      <td><span className={s.medsDone ? 'text-green-600' : 'text-gray-400'}>{s.medsDone ? '✓' : '–'}</span></td>
                      <td><span className={s.mealsDone ? 'text-green-600' : 'text-gray-400'}>{s.mealsDone ? '✓' : '–'}</span></td>
                      <td>{s.alerts > 0 ? <span className="badge badge-red">{s.alerts} alert</span> : <span className="text-green-600 text-xs">Aman</span>}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-lg border border-gray-100">
              <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-1.5">
                  <Package size={14} className="text-orange-500" /> Stok Kritis
                </h3>
                <a href="#/stock" className="text-xs" style={{ color: '#714B67' }}>Semua →</a>
              </div>
              <div className="divide-y divide-gray-50">
                {stockItems.filter(s => s.status !== 'ok').map(s => (
                  <div key={s.id} className="px-4 py-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-medium text-gray-800">{s.item}</p>
                        <p className="text-xs text-gray-500">{s.patientName}</p>
                      </div>
                      <span className={`badge ${s.status === 'critical' ? 'badge-red' : 'badge-yellow'}`}>{s.qty} {s.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div className="col-span-2 bg-white rounded-lg border border-gray-100">
              <div className="px-4 py-3 border-b border-gray-100">
                <h3 className="font-semibold text-gray-700 text-sm">Aktivitas Terkini</h3>
              </div>
              <div className="divide-y divide-gray-50 max-h-72 overflow-y-auto">
                {recentActivities.map((a, i) => (
                  <div key={i} className="px-4 py-2.5 flex items-start gap-3">
                    <span className="text-xs text-gray-400 w-10 flex-shrink-0 mt-0.5">{a.time}</span>
                    <div className="flex items-start gap-2">
                      <div className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${a.type === 'alert' ? 'bg-red-500' : a.type === 'ok' ? 'bg-green-500' : a.type === 'ticket' ? 'bg-yellow-500' : 'bg-blue-400'}`} />
                      <span className="text-xs text-gray-700">{a.msg}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-lg border border-gray-100">
              <div className="px-4 py-3 border-b border-gray-100">
                <h3 className="font-semibold text-gray-700 text-sm">Data Per Area</h3>
              </div>
              <div className="divide-y divide-gray-50">
                {centerData.map((c, i) => (
                  <div key={i} className="px-4 py-2.5 flex items-center justify-between">
                    <span className="text-xs text-gray-700">{c.center}</span>
                    <div className="flex gap-3">
                      <span className="text-xs text-gray-500">{c.clients} klien</span>
                      <span className="text-xs text-gray-500">{c.cg} CG</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-3 border-t border-gray-100">
                <div className="flex justify-between text-xs font-semibold text-gray-600">
                  <span>Total</span>
                  <span>{patients.length} klien · 5 CG</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── KPI TAB ──────────────────────────────────────────────── */}
      {dashTab === 'KPI' && (
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            {kpiCards.map(k => (
              <div key={k.label} className="bg-white rounded-lg border border-gray-100 p-5 stat-card">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs text-gray-500 font-medium mb-2">{k.label}</p>
                    <p className="text-3xl font-bold text-gray-800">{k.value}</p>
                    <p className="text-xs text-gray-400 mt-1">{k.sub}</p>
                  </div>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: k.color + '20' }}>
                    <k.icon size={20} style={{ color: k.color }} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-lg border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-700 text-sm mb-4 flex items-center gap-2"><Zap size={15} className="text-yellow-500" /> Target KPI Bulan Ini</h3>
            <div className="space-y-3">
              {[
                { label: 'Kepatuhan Obat', current: 87, target: 90, color: '#28a745' },
                { label: 'Sesi Tepat Waktu', current: 94, target: 95, color: '#714B67' },
                { label: 'Kepuasan NOK', current: 84, target: 90, color: '#17a2b8' },
                { label: 'Konversi Trial', current: 67, target: 70, color: '#ffc107' },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex justify-between text-xs text-gray-600 mb-1">
                    <span>{item.label}</span>
                    <span className="font-medium">{item.current}% / target {item.target}%</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all" style={{ width: `${item.current}%`, background: item.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── OPERASIONAL TAB ──────────────────────────────────────── */}
      {dashTab === 'Operasional' && (
        <div className="p-6 space-y-4">
          <div className="bg-white rounded-lg border border-gray-100">
            <div className="px-4 py-3 border-b border-gray-100">
              <h3 className="font-semibold text-gray-700 text-sm">Breakdown Per Area — {new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</h3>
            </div>
            <table className="odoo-table">
              <thead>
                <tr>
                  <th>Area</th>
                  <th>Klien Aktif</th>
                  <th>CG Bertugas</th>
                  <th>Sesi Hari Ini</th>
                  <th>Alert Aktif</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {centerData.map((c, i) => (
                  <tr key={i}>
                    <td className="font-medium text-gray-800">{c.center}</td>
                    <td className="text-gray-700">{c.clients}</td>
                    <td className="text-gray-700">{c.cg}</td>
                    <td className="text-gray-700">{c.sesi}</td>
                    <td>
                      {c.alerts > 0
                        ? <span className="badge badge-red">{c.alerts} alert</span>
                        : <span className="text-green-600 text-xs font-medium">Aman</span>}
                    </td>
                    <td><Badge status={c.alerts > 0 ? 'low' : 'active'} label={c.alerts > 0 ? 'Perlu Perhatian' : 'Normal'} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="px-4 py-3 border-t border-gray-100 flex gap-6 text-xs font-semibold text-gray-600">
              <span>Total: {centerData.reduce((a, c) => a + c.clients, 0)} klien</span>
              <span>{centerData.reduce((a, c) => a + c.cg, 0)} CG bertugas</span>
              <span>{centerData.reduce((a, c) => a + c.sesi, 0)} sesi aktif</span>
              <span className="text-red-500">{centerData.reduce((a, c) => a + c.alerts, 0)} alert aktif</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
