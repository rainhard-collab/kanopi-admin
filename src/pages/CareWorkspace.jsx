import { useState } from 'react';
import { AlertTriangle, CheckCircle, Clock, Plus, Eye, X, Bell, Phone } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { workspaceSessions as initialSessions, patients } from '../data/mockData';

// ── Session Detail Slide-Over (W21) ──────────────────────────────────────
function SessionDetail({ session, onClose }) {
  const alertMsgs = session.alerts >= 2
    ? ['BP 165/95 melewati threshold (140/90)', 'Stok oksigen kritis (1 tabung)']
    : session.alerts === 1
      ? ['BP 165/95 melewati threshold (140/90)']
      : [];

  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-30" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full bg-white shadow-xl z-40 overflow-y-auto flex flex-col" style={{ width: 360 }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 sticky top-0 bg-white">
          <div>
            <h3 className="font-semibold text-gray-800">{session.patientName}</h3>
            <div className="flex gap-2 mt-1">
              <span className={`badge ${session.type === 'Live-In' ? 'badge-purple' : 'badge-blue'}`}>{session.type}</span>
              <Badge status={session.status} label={session.status === 'active' ? 'Aktif' : 'Dijadwalkan'} />
            </div>
          </div>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>

        <div className="p-5 space-y-5 flex-1">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Caregiver', session.caregiver],
              ['Area', session.center],
              ['Aktivitas Terakhir', session.lastActivity ? session.lastActivity.split(' ')[1] : '—'],
            ].map(([label, val]) => (
              <div key={label} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase font-medium">{label}</p>
                <p className="text-sm text-gray-700 mt-0.5">{val}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Progress Hari Ini</h4>
            <div className="space-y-2">
              {[
                { label: 'Cek Vital', done: session.vitalsDone },
                { label: 'Pemberian Obat', done: session.medsDone },
                { label: 'Makan', done: session.mealsDone },
              ].map(item => (
                <div key={item.label} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-700">{item.label}</span>
                  {item.done
                    ? <span className="flex items-center gap-1 text-green-600 text-xs font-medium"><CheckCircle size={13} /> Selesai</span>
                    : <span className="flex items-center gap-1 text-gray-400 text-xs"><Clock size={13} /> Pending</span>}
                </div>
              ))}
            </div>
          </div>

          {alertMsgs.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold text-red-700 mb-2 flex items-center gap-1.5">
                <AlertTriangle size={14} /> Alert Aktif
              </h4>
              <div className="space-y-2">
                {alertMsgs.map((msg, i) => (
                  <div key={i} className="bg-red-50 border border-red-100 rounded-lg px-3 py-2 text-xs text-red-700">{msg}</div>
                ))}
              </div>
            </div>
          )}

          <div className="bg-blue-50 rounded-lg p-3">
            <p className="text-xs font-bold text-blue-700 uppercase mb-2">Ringkasan Care Plan</p>
            <div className="space-y-1 text-xs text-gray-700">
              <p>BP Threshold: <strong>140/90 mmHg</strong></p>
              <p>SpO2 Min: <strong>95%</strong></p>
              <p>Frekuensi Vital: <strong>2x sehari (pagi & sore)</strong></p>
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-gray-100 flex gap-2">
          <button className="odoo-btn text-sm flex-1 justify-center"><Phone size={13} /> Hubungi CG</button>
          <button className="odoo-btn-outline text-sm flex-1 justify-center"><Bell size={13} /> Kirim Notif NOK</button>
        </div>
      </div>
    </>
  );
}

// ── Add Session / Client Modal (W22) ─────────────────────────────────────
function TambahSesiModal({ title, onClose, onSave }) {
  const [form, setForm] = useState({
    patientId: '', caregiver: '', type: 'Live-In', startDatetime: '', note: '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const activePats = patients.filter(p => p.status === 'active' || p.status === 'trial');
  const valid = form.patientId && form.caregiver && form.startDatetime;

  function handleSave() {
    if (!valid) return;
    const pat = patients.find(p => p.id === parseInt(form.patientId));
    onSave({
      patientName: pat?.name || '', caregiver: form.caregiver,
      type: form.type, center: pat?.center || '',
      status: 'scheduled', vitalsDone: false, medsDone: false, mealsDone: false,
      alerts: 0, lastActivity: null,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">{title}</h3>
          <button onClick={onClose}><X size={16} className="text-gray-400" /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Pasien *</label>
            <select value={form.patientId} onChange={e => set('patientId', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              <option value="">-- Pilih Pasien --</option>
              {activePats.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Caregiver *</label>
            <input value={form.caregiver} onChange={e => set('caregiver', e.target.value)}
              placeholder="Nama caregiver"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tipe</label>
            <select value={form.type} onChange={e => set('type', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              <option>Live-In</option>
              <option>Visit</option>
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tanggal & Waktu Mulai *</label>
            <input type="datetime-local" value={form.startDatetime} onChange={e => set('startDatetime', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Catatan (opsional)</label>
            <textarea value={form.note} onChange={e => set('note', e.target.value)}
              placeholder="Catatan khusus untuk sesi ini..." rows={3}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400 resize-none" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline text-sm">Batal</button>
          <button onClick={handleSave} disabled={!valid} className="odoo-btn text-sm disabled:opacity-40">Simpan</button>
        </div>
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────
export default function CareWorkspace() {
  const [sessions, setSessions] = useState(initialSessions);
  const [detailSession, setDetailSession] = useState(null);
  const [showTambahSesi, setShowTambahSesi] = useState(false);
  const [showTambahKlien, setShowTambahKlien] = useState(false);

  const active = sessions.filter(s => s.status === 'active').length;
  const scheduled = sessions.filter(s => s.status === 'scheduled').length;
  const alerts = sessions.reduce((a, s) => a + s.alerts, 0);

  const progressIcon = (done) => done
    ? <CheckCircle size={14} className="text-green-500" />
    : <Clock size={14} className="text-gray-300" />;

  function handleAddSession(data) {
    setSessions(prev => [...prev, { id: Math.max(...prev.map(s => s.id)) + 1, ...data }]);
  }

  return (
    <div>
      <PageHeader
        breadcrumb={['Care Workspace', 'Sesi Aktif']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm" onClick={() => setShowTambahSesi(true)}><Plus size={13} /> Tambah Sesi</button>
            <button className="odoo-btn text-sm" onClick={() => setShowTambahKlien(true)}><Plus size={13} /> Tambah Klien</button>
          </div>
        }
      />

      <div className="p-6 space-y-4">
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Sesi Aktif', value: active, color: '#28a745', sub: `dari ${sessions.length} terjadwal` },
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

        <div className="bg-white rounded-lg border border-gray-100">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-700 text-sm">Semua Sesi — {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</h3>
            {alerts > 0 && (
              <div className="flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1 rounded-full text-xs font-medium">
                <AlertTriangle size={12} /> {alerts} alert perlu tindakan
              </div>
            )}
          </div>

          <table className="odoo-table">
            <thead>
              <tr>
                <th>Pasien</th><th>Caregiver</th><th>Tipe</th><th>Area</th><th>Status</th>
                <th>Vital</th><th>Obat</th><th>Makan</th><th>Alert</th><th>Aktivitas Terakhir</th><th></th>
              </tr>
            </thead>
            <tbody>
              {sessions.map(s => (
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
                    <button onClick={() => setDetailSession(s)}
                      className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center gap-1">
                      <Eye size={11} /> Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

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

      {detailSession && <SessionDetail session={detailSession} onClose={() => setDetailSession(null)} />}
      {showTambahSesi && <TambahSesiModal title="Tambah Sesi" onClose={() => setShowTambahSesi(false)} onSave={handleAddSession} />}
      {showTambahKlien && <TambahSesiModal title="Tambah Klien Baru" onClose={() => setShowTambahKlien(false)} onSave={handleAddSession} />}
    </div>
  );
}
