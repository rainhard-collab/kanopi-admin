import { useState } from 'react';
import { Plus, Download, X } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { contracts as initialContracts, patients } from '../data/mockData';

const TABS = ['Semua', 'Aktif', 'Trial', 'Berakhir'];

const mockSessionHistory = [
  { date: '2026-05-21', shift: 'Pagi 07:00–15:00', cg: 'Fitri Handayani', duration: '8j', status: 'done' },
  { date: '2026-05-20', shift: 'Pagi 07:00–15:00', cg: 'Fitri Handayani', duration: '8j', status: 'done' },
  { date: '2026-05-19', shift: 'Sore 15:00–22:00', cg: 'Fitri Handayani', duration: '7j', status: 'done' },
  { date: '2026-05-18', shift: 'Pagi 07:00–15:00', cg: 'Dewi Pratiwi', duration: '8j', status: 'cancel' },
  { date: '2026-05-17', shift: 'Pagi 07:00–15:00', cg: 'Fitri Handayani', duration: '8j', status: 'done' },
];

function addMonths(dateStr, months) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  if (months === 1) d.setMonth(d.getMonth() + 1);
  else if (months === 3) d.setMonth(d.getMonth() + 3);
  else if (months === 6) d.setMonth(d.getMonth() + 6);
  else if (months === 12) d.setFullYear(d.getFullYear() + 1);
  return d.toISOString().split('T')[0];
}
const durationMonths = { '1 bulan': 1, '3 bulan': 3, '6 bulan': 6, '1 tahun': 12 };

// ── Create Contract Modal ────────────────────────────────────────────────
function CreateContractModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    patientId: '', type: 'Home Care Live-In', duration: '1 bulan',
    sessions: '', caregiver: '', startDate: '', billing: '', status: 'active',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.patientId && form.caregiver && form.startDate && form.billing;

  function handleSave() {
    if (!valid) return;
    const pat = patients.find(p => p.id === parseInt(form.patientId));
    onSave({
      patientName: pat?.name || '', patientId: parseInt(form.patientId),
      type: form.type, duration: form.duration, caregiver: form.caregiver,
      startDate: form.startDate,
      endDate: addMonths(form.startDate, durationMonths[form.duration]),
      billing: form.billing, status: form.status,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white">
          <h2 className="font-semibold text-gray-800">Buat Kontrak Layanan Baru</h2>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Pasien *</label>
            <select value={form.patientId} onChange={e => set('patientId', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              <option value="">-- Pilih Pasien --</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tipe Layanan *</label>
            <select value={form.type} onChange={e => set('type', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              <option>Home Care Live-In</option>
              <option>Home Care Visit</option>
            </select>
          </div>
          {form.type === 'Home Care Visit' && (
            <div>
              <label className="block text-xs text-gray-500 mb-1">Jumlah Sesi</label>
              <input type="number" value={form.sessions} onChange={e => set('sessions', e.target.value)}
                placeholder="Contoh: 12"
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
            </div>
          )}
          <div>
            <label className="block text-xs text-gray-500 mb-1">Durasi *</label>
            <select value={form.duration} onChange={e => set('duration', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              {Object.keys(durationMonths).map(d => <option key={d}>{d}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Caregiver *</label>
            <input value={form.caregiver} onChange={e => set('caregiver', e.target.value)}
              placeholder="Nama caregiver"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tanggal Mulai *</label>
            <input type="date" value={form.startDate} onChange={e => set('startDate', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
            {form.startDate && (
              <p className="text-xs text-gray-400 mt-1">
                Berakhir: {addMonths(form.startDate, durationMonths[form.duration])}
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Billing *</label>
            <input value={form.billing} onChange={e => set('billing', e.target.value)}
              placeholder="Rp 8.500.000/bulan"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Status Awal</label>
            <select value={form.status} onChange={e => set('status', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              <option value="active">Aktif</option>
              <option value="trial">Trial</option>
            </select>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline">Batal</button>
          <button onClick={handleSave} disabled={!valid} className="odoo-btn disabled:opacity-40">Buat Kontrak</button>
        </div>
      </div>
    </div>
  );
}

// ── Contract Detail Slide-Over ───────────────────────────────────────────
function ContractDetail({ contract, onClose }) {
  return (
    <>
      <div className="fixed inset-0 bg-black/20 z-30" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full bg-white shadow-xl z-40 overflow-y-auto flex flex-col" style={{ width: 380 }}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 sticky top-0 bg-white">
          <div>
            <h3 className="font-semibold text-gray-800">{contract.patientName}</h3>
            <div className="flex gap-2 mt-1">
              <span className={`badge ${contract.type.includes('Live-In') ? 'badge-purple' : 'badge-blue'}`}>{contract.type}</span>
              <Badge status={contract.status} />
            </div>
          </div>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>

        <div className="p-5 space-y-5 flex-1">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Tipe', contract.type],
              ['Durasi', contract.duration],
              ['Caregiver', contract.caregiver],
              ['Mulai', contract.startDate],
              ['Berakhir', contract.endDate],
              ['Billing', contract.billing],
            ].map(([label, val]) => (
              <div key={label} className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-400 uppercase font-medium">{label}</p>
                <p className="text-sm text-gray-700 font-medium mt-0.5">{val}</p>
              </div>
            ))}
          </div>

          <div>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">Riwayat Sesi</h4>
            <table className="odoo-table">
              <thead>
                <tr><th>Tanggal</th><th>Shift</th><th>Durasi</th><th>Status</th></tr>
              </thead>
              <tbody>
                {mockSessionHistory.map((s, i) => (
                  <tr key={i}>
                    <td className="text-xs">{s.date}</td>
                    <td className="text-xs text-gray-600">{s.shift}</td>
                    <td className="text-xs text-gray-600">{s.duration}</td>
                    <td>
                      <span className={`badge ${s.status === 'done' ? 'badge-green' : 'badge-red'}`}>
                        {s.status === 'done' ? 'Selesai' : 'Batal'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-gray-100 flex gap-2">
          <button className="odoo-btn text-sm flex-1 justify-center" disabled={contract.status === 'expired'}>
            Perpanjang Kontrak
          </button>
          <button className="odoo-btn odoo-btn-danger text-sm flex-1 justify-center" disabled={contract.status === 'expired'}>
            Hentikan Layanan
          </button>
        </div>
      </div>
    </>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────
export default function Contracts() {
  const [tab, setTab] = useState('Semua');
  const [contracts, setContracts] = useState(initialContracts);
  const [showCreate, setShowCreate] = useState(false);
  const [detailContract, setDetailContract] = useState(null);

  function handleSaveContract(data) {
    setContracts(prev => [...prev, { id: Math.max(...prev.map(c => c.id)) + 1, ...data }]);
  }

  const filtered = contracts.filter(c =>
    tab === 'Semua' || (tab === 'Aktif' && c.status === 'active') ||
    (tab === 'Trial' && c.status === 'trial') || (tab === 'Berakhir' && c.status === 'expired')
  );

  return (
    <div>
      <PageHeader
        breadcrumb={['Kontrak Layanan', 'Daftar Kontrak']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm"><Download size={13} /> Export</button>
            <button className="odoo-btn" onClick={() => setShowCreate(true)}><Plus size={14} /> Buat Kontrak Baru</button>
          </div>
        }
      />

      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="flex border-b border-gray-100">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="px-4 py-2.5 text-sm font-medium border-b-2"
                style={{ borderColor: tab === t ? '#714B67' : 'transparent', color: tab === t ? '#714B67' : '#666' }}>
                {t}
                <span className="ml-1.5 text-xs bg-gray-100 rounded-full px-1.5 py-0.5 text-gray-500">
                  {t === 'Semua' ? contracts.length : contracts.filter(c =>
                    (t === 'Aktif' && c.status === 'active') || (t === 'Trial' && c.status === 'trial') || (t === 'Berakhir' && c.status === 'expired')
                  ).length}
                </span>
              </button>
            ))}
          </div>

          <table className="odoo-table">
            <thead>
              <tr>
                <th>Pasien</th><th>Tipe Layanan</th><th>Caregiver</th><th>Durasi</th>
                <th>Mulai</th><th>Berakhir</th><th>Billing</th><th>Status</th><th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id}>
                  <td className="font-medium text-gray-800">{c.patientName}</td>
                  <td><span className={`badge ${c.type.includes('Live-In') ? 'badge-purple' : 'badge-blue'}`}>{c.type}</span></td>
                  <td className="text-gray-600">{c.caregiver}</td>
                  <td className="text-gray-600">{c.duration}</td>
                  <td className="text-gray-600">{c.startDate}</td>
                  <td className={c.status === 'expired' ? 'text-red-500 font-medium' : 'text-gray-600'}>{c.endDate}</td>
                  <td className="text-gray-700 font-medium">{c.billing}</td>
                  <td><Badge status={c.status} /></td>
                  <td>
                    <div className="flex gap-1">
                      <button onClick={() => setDetailContract(c)}
                        className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">Lihat</button>
                      {c.status !== 'expired' && <button className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">Perpanjang</button>}
                      {c.status === 'expired' && <button className="text-xs px-2 py-1 rounded border text-green-600 border-green-200 hover:bg-green-50">Perbarui</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showCreate && <CreateContractModal onClose={() => setShowCreate(false)} onSave={handleSaveContract} />}
      {detailContract && <ContractDetail contract={detailContract} onClose={() => setDetailContract(null)} />}
    </div>
  );
}
