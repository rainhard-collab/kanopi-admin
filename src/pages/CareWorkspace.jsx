import { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Plus, Eye } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { workspaceSessions } from '../data/mockData';

export default function CareWorkspace() {
  const [view, setView] = useState('list');

  const active = workspaceSessions.filter(s => s.status === 'active').length;
  const scheduled = workspaceSessions.filter(s => s.status === 'scheduled').length;
  const alerts = workspaceSessions.reduce((a, s) => a + s.alerts, 0);

  const progressIcon = (done) => done
    ? <CheckCircle size={14} className="text-green-500" />
    : <Clock size={14} className="text-gray-300" />;

  return (
    <div>
      <PageHeader
        breadcrumb={['Care Workspace', 'Sesi Aktif']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm"><Plus size={13} /> Tambah Sesi</button>
            <button className="odoo-btn text-sm"><Plus size={13} /> Tambah Klien</button>
          </div>
        }
      />

      <div className="p-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Sesi Aktif', value: active, color: '#28a745', sub: 'dari ' + workspaceSessions.length + ' terjadwal' },
            { label: 'Sesi Terjadwal', value: scheduled, color: '#17a2b8', sub: 'Belum dimulai' },
            { label: 'Alert Aktif', value: alerts, color: '#dc3545', sub: 'Perlu perhatian' },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
              <p className="text-xs text-gray-500 uppercase font-medium">{s.label}</p>
              <p className="text-2xl font-bold mt-1" style={{ color: s.color }}>{s.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{s.sub}</p>
            </div>
          ))}
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-700 text-sm">Semua Sesi — {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3>
            <div className="flex gap-2 items-center">
              {alerts > 0 && (
                <div className="flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-medium">
                  <AlertTriangle size={12} /> {alerts} alert perlu tindakan
                </div>
              )}
            </div>
          </div>

          <table className="odoo-table">
            <thead>
              <tr>
                <th>Pasien</th>
                <th>Caregiver</th>
                <th>Tipe</th>
                <th>Area</th>
                <th>Status</th>
                <th>Vital</th>
                <th>Obat</th>
                <th>Makan</th>
                <th>Alert</th>
                <th>Aktivitas Terakhir</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {workspaceSessions.map(s => (
                <tr key={s.id}>
                  <td className="font-medium text-gray-800">{s.patientName}</td>
                  <td className="text-gray-600">{s.caregiver}</td>
                  <td><span className={`badge ${s.type === 'Live-In' ? 'badge-purple' : 'badge-blue'}`}>{s.type}</span></td>
                  <td className="text-gray-500 text-xs">{s.center}</td>
                  <td><Badge status={s.status} label={s.status === 'active' ? 'Aktif' : 'Dijadwalkan'} /></td>
                  <td className="text-center">{progressIcon(s.vitalsDone)}</td>
                  <td className="text-center">{progressIcon(s.medsDone)}</td>
                  <td className="text-center">{progressIcon(s.mealsDone)}</td>
                  <td>
                    {s.alerts > 0
                      ? <span className="flex items-center gap-1 text-red-600 font-semibold text-xs"><AlertTriangle size={12} /> {s.alerts}</span>
                      : <span className="text-green-500 text-xs">Aman</span>}
                  </td>
                  <td className="text-gray-400 text-xs">{s.lastActivity ? s.lastActivity.split(' ')[1] : '—'}</td>
                  <td>
                    <button className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center gap-1">
                      <Eye size={11} /> Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Alert detail */}
        {alerts > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle size={16} className="text-red-500" />
              <h4 className="text-sm font-semibold text-red-700">Alert Aktif yang Perlu Perhatian</h4>
            </div>
            <div className="space-y-2">
              <div className="bg-white rounded border border-red-100 p-3 text-sm">
                <span className="font-medium text-gray-800">Budi Santoso</span>
                <span className="text-gray-600"> — BP 165/95 mmHg melewati threshold (140/90). Caregiver: Fitri Handayani. NOK sudah dinotifikasi.</span>
                <div className="flex gap-2 mt-2">
                  <button className="odoo-btn odoo-btn-sm">Tandai Ditangani</button>
                  <button className="odoo-btn-outline odoo-btn-sm">Hubungi CG</button>
                </div>
              </div>
              <div className="bg-white rounded border border-red-100 p-3 text-sm">
                <span className="font-medium text-gray-800">Agus Supriyono</span>
                <span className="text-gray-600"> — Stok oksigen kritis (1 tabung). Stok Metformin rendah (3 tablet). Hubungi NOK segera.</span>
                <div className="flex gap-2 mt-2">
                  <button className="odoo-btn odoo-btn-sm">Tandai Ditangani</button>
                  <button className="odoo-btn-outline odoo-btn-sm">Kirim Notifikasi NOK</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
