import { useState } from 'react';
import { Ticket, AlertTriangle, Clock, CheckCircle, MessageCircle, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { tickets } from '../data/mockData';

const TABS = ['Semua', 'Terbuka', 'Diproses', 'Selesai'];

const priorityBadge = (p) => {
  const map = { high: 'badge-red', medium: 'badge-yellow', low: 'badge-blue' };
  const label = { high: 'Tinggi', medium: 'Sedang', low: 'Rendah' };
  return <span className={`badge ${map[p]}`}>{label[p]}</span>;
};

export default function Tickets() {
  const [tab, setTab] = useState('Semua');
  const [selected, setSelected] = useState(null);

  const filtered = tickets.filter(t =>
    tab === 'Semua' || (tab === 'Terbuka' && t.status === 'open') || (tab === 'Diproses' && t.status === 'in-progress') || (tab === 'Selesai' && t.status === 'resolved')
  );

  const sel = selected ? tickets.find(t => t.id === selected) : null;

  const kpiData = [
    { label: 'Total Tiket', value: tickets.length, color: '#714B67' },
    { label: 'Terbuka', value: tickets.filter(t => t.status === 'open').length, color: '#dc3545' },
    { label: 'Rata-rata Response', value: '2j 15m', color: '#ffc107' },
    { label: 'Selesai Hari Ini', value: tickets.filter(t => t.status === 'resolved').length, color: '#28a745' },
  ];

  return (
    <div>
      <PageHeader breadcrumb={['Tiket & Komplain', 'Dashboard CS']} />

      <div className="p-6 space-y-4">
        {/* KPI */}
        <div className="grid grid-cols-4 gap-4">
          {kpiData.map(k => (
            <div key={k.label} className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
              <p className="text-xs text-gray-500 uppercase font-medium">{k.label}</p>
              <p className="text-2xl font-bold mt-1" style={{ color: k.color }}>{k.value}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-4">
          {/* Ticket list */}
          <div className="flex-1 bg-white rounded-lg border border-gray-100">
            <div className="flex border-b border-gray-100">
              {TABS.map(t => (
                <button key={t} onClick={() => setTab(t)}
                  className="px-4 py-2.5 text-sm font-medium border-b-2"
                  style={{ borderColor: tab === t ? '#714B67' : 'transparent', color: tab === t ? '#714B67' : '#666' }}>
                  {t}
                  <span className="ml-1.5 text-xs bg-gray-100 rounded-full px-1.5 py-0.5 text-gray-500">
                    {tickets.filter(ti =>
                      t === 'Semua' || (t === 'Terbuka' && ti.status === 'open') || (t === 'Diproses' && ti.status === 'in-progress') || (t === 'Selesai' && ti.status === 'resolved')
                    ).length}
                  </span>
                </button>
              ))}
            </div>

            <table className="odoo-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Pasien / NOK</th>
                  <th>Kategori</th>
                  <th>Subjek</th>
                  <th>Prioritas</th>
                  <th>Status</th>
                  <th>Dibuat</th>
                  <th>Response</th>
                  <th>Riwayat Klien</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(t => (
                  <tr key={t.id} className={`cursor-pointer ${selected === t.id ? 'selected' : ''}`} onClick={() => setSelected(t.id)}>
                    <td className="font-mono text-xs text-gray-500">{t.id}</td>
                    <td>
                      <div className="font-medium text-gray-800">{t.patientName}</div>
                      <div className="text-xs text-gray-400">NOK: {t.nok}</div>
                    </td>
                    <td><span className="badge badge-gray">{t.category}</span></td>
                    <td className="text-gray-700 text-sm max-w-xs">{t.subject}</td>
                    <td>{priorityBadge(t.priority)}</td>
                    <td><Badge status={t.status} label={t.status === 'open' ? 'Terbuka' : t.status === 'in-progress' ? 'Diproses' : 'Selesai'} /></td>
                    <td className="text-gray-500 text-xs whitespace-nowrap">{t.created.split(' ')[0]}</td>
                    <td className="text-gray-500 text-xs">{t.responseTime || '—'}</td>
                    <td className="text-gray-500 text-xs">{t.clientAge} · {t.cgHistory} CG</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Detail panel */}
          {sel && (
            <div className="w-80 flex-shrink-0 bg-white rounded-lg border border-gray-100 flex flex-col">
              <div className="px-4 py-3 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-gray-500">{sel.id}</span>
                  <button className="text-xs text-gray-400 hover:text-gray-600" onClick={() => setSelected(null)}>✕</button>
                </div>
                <h3 className="font-semibold text-gray-800 mt-1 text-sm">{sel.subject}</h3>
                <div className="flex items-center gap-2 mt-2">
                  <Badge status={sel.status} label={sel.status === 'open' ? 'Terbuka' : sel.status === 'in-progress' ? 'Diproses' : 'Selesai'} />
                  {priorityBadge(sel.priority)}
                </div>
              </div>

              <div className="px-4 py-3 space-y-3 flex-1">
                <div>
                  <p className="text-xs text-gray-400 uppercase font-medium">Pasien</p>
                  <p className="text-sm text-gray-700">{sel.patientName}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-medium">NOK yang Komplain</p>
                  <p className="text-sm text-gray-700">{sel.nok}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-medium">Riwayat Klien</p>
                  <p className="text-sm text-gray-700">{sel.clientAge} · {sel.cgHistory} caregiver pernah dipakai</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-medium">Kategori</p>
                  <p className="text-sm text-gray-700">{sel.category}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase font-medium">Dibuat</p>
                  <p className="text-sm text-gray-700">{sel.created}</p>
                </div>
                {sel.responseTime && (
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-medium">Waktu Response</p>
                    <p className="text-sm text-green-600 font-medium">{sel.responseTime}</p>
                  </div>
                )}
              </div>

              <div className="px-4 py-3 border-t border-gray-100 space-y-2">
                <textarea className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none resize-none" rows={3} placeholder="Tulis balasan ke NOK..." />
                <div className="flex gap-2">
                  <button className="odoo-btn flex-1 text-xs">Balas & Tutup</button>
                  <button className="odoo-btn-outline text-xs"><Phone size={11} /></button>
                  <button className="odoo-btn-outline text-xs"><MessageCircle size={11} /></button>
                </div>
                {sel.status !== 'resolved' && (
                  <button className="w-full odoo-btn-outline text-xs text-center">Tandai Selesai</button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
