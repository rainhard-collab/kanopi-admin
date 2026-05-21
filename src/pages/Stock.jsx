import { useState } from 'react';
import { Package, AlertTriangle, Bell, Plus, X, CheckCircle } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { stockItems as initialStock } from '../data/mockData';
import { patients } from '../data/mockData';

const typeIcon = { 'Obat': '💊', 'Pampers': '🧴', 'Oksigen': '🫁' };

function computeStatus(qty, threshold) {
  if (qty <= 0 || qty < threshold * 0.5) return 'critical';
  if (qty < threshold) return 'low';
  return 'ok';
}

// ── Modal: Tambah Stok (update qty for existing item) ──────────────────────
function TambahStokModal({ item, onClose, onSave }) {
  const [qty, setQty] = useState('');
  const [note, setNote] = useState('');

  function handleSave() {
    const added = parseInt(qty, 10);
    if (!added || added <= 0) return;
    onSave(item.id, added, note);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm mx-4">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800 text-sm">Tambah Stok</h3>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-gray-50 rounded-lg p-3 text-sm space-y-1">
            <p className="font-medium text-gray-800">{item.item}</p>
            <p className="text-gray-500 text-xs">{item.patientName} · {item.caregiver}</p>
            <p className="text-xs">
              Stok saat ini:{' '}
              <span className={`font-bold ${item.status === 'critical' ? 'text-red-600' : item.status === 'low' ? 'text-yellow-600' : 'text-green-600'}`}>
                {item.qty} {item.unit}
              </span>
              {' '}· Threshold: Min. {item.threshold} {item.unit}
            </p>
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">Jumlah yang ditambahkan *</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                value={qty}
                onChange={e => setQty(e.target.value)}
                placeholder="0"
                className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400"
              />
              <span className="text-sm text-gray-500 w-16">{item.unit}</span>
            </div>
            {qty && parseInt(qty) > 0 && (
              <p className="text-xs text-green-600 mt-1">
                Stok baru: {item.qty + parseInt(qty)} {item.unit}
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">Catatan (opsional)</label>
            <input
              type="text"
              value={note}
              onChange={e => setNote(e.target.value)}
              placeholder="Misal: Beli di apotek Kimia Farma"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400"
            />
          </div>
        </div>

        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline text-sm">Batal</button>
          <button onClick={handleSave} disabled={!qty || parseInt(qty) <= 0} className="odoo-btn text-sm disabled:opacity-40">
            <CheckCircle size={13} /> Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Modal: Edit Threshold ──────────────────────────────────────────────────
function EditThresholdModal({ item, onClose, onSave }) {
  const [threshold, setThreshold] = useState(item.threshold);

  function handleSave() {
    const val = parseInt(threshold, 10);
    if (!val || val <= 0) return;
    onSave(item.id, val);
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm mx-4">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800 text-sm">Edit Threshold Stok</h3>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>

        <div className="p-5 space-y-4">
          <div className="bg-gray-50 rounded-lg p-3 text-sm">
            <p className="font-medium text-gray-800">{item.item}</p>
            <p className="text-gray-500 text-xs mt-0.5">{item.patientName}</p>
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">Threshold minimum *</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="1"
                value={threshold}
                onChange={e => setThreshold(e.target.value)}
                className="flex-1 border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400"
              />
              <span className="text-sm text-gray-500 w-16">{item.unit}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">Notifikasi otomatis dikirim bila stok di bawah threshold ini.</p>
          </div>
        </div>

        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline text-sm">Batal</button>
          <button onClick={handleSave} className="odoo-btn text-sm">
            <CheckCircle size={13} /> Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Modal: Tambah Item Stok Baru ───────────────────────────────────────────
const TYPES = ['Obat', 'Pampers', 'Oksigen', 'Lainnya'];
const UNITS = { 'Obat': 'tablet', 'Pampers': 'buah', 'Oksigen': 'tabung', 'Lainnya': 'unit' };

function TambahItemModal({ onClose, onSave }) {
  const [form, setForm] = useState({
    patientId: '',
    type: 'Obat',
    item: '',
    qty: '',
    unit: 'tablet',
    threshold: '',
  });

  function set(key, val) {
    setForm(f => {
      const next = { ...f, [key]: val };
      if (key === 'type') next.unit = UNITS[val] || 'unit';
      return next;
    });
  }

  const selectedPatient = patients.find(p => p.id === parseInt(form.patientId));

  function handleSave() {
    if (!form.patientId || !form.item || !form.qty || !form.threshold) return;
    onSave({
      patientId: parseInt(form.patientId),
      patientName: selectedPatient?.name || '',
      caregiver: selectedPatient?.caregiver || '',
      type: form.type,
      item: form.item,
      qty: parseInt(form.qty),
      unit: form.unit,
      threshold: parseInt(form.threshold),
    });
    onClose();
  }

  const valid = form.patientId && form.item && form.qty && form.threshold;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800 text-sm">Tambah Item Stok Baru</h3>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>

        <div className="p-5 space-y-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Pasien *</label>
            <select value={form.patientId} onChange={e => set('patientId', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              <option value="">-- Pilih Pasien --</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {selectedPatient && (
            <div className="text-xs text-gray-500 bg-blue-50 rounded px-3 py-2">
              Caregiver: <span className="font-medium text-gray-700">{selectedPatient.caregiver}</span>
            </div>
          )}

          <div>
            <label className="block text-xs text-gray-500 mb-1">Tipe Stok *</label>
            <div className="flex gap-2">
              {TYPES.map(t => (
                <button key={t} onClick={() => set('type', t)}
                  className={`px-3 py-1.5 text-xs rounded-full border transition-colors ${form.type === t ? 'border-purple-600 text-purple-700 bg-purple-50' : 'border-gray-200 text-gray-600 hover:bg-gray-50'}`}>
                  {typeIcon[t] || '📦'} {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1">Nama Item *</label>
            <input
              type="text"
              value={form.item}
              onChange={e => set('item', e.target.value)}
              placeholder="Misal: Amlodipine 5mg, Pampers Dewasa L"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Stok Awal *</label>
              <input
                type="number" min="0"
                value={form.qty}
                onChange={e => set('qty', e.target.value)}
                placeholder="0"
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Satuan</label>
              <input
                type="text"
                value={form.unit}
                onChange={e => set('unit', e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Threshold *</label>
              <input
                type="number" min="1"
                value={form.threshold}
                onChange={e => set('threshold', e.target.value)}
                placeholder="Min."
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400"
              />
            </div>
          </div>
          <p className="text-xs text-gray-400">Notifikasi otomatis dikirim bila stok di bawah threshold.</p>
        </div>

        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline text-sm">Batal</button>
          <button onClick={handleSave} disabled={!valid} className="odoo-btn text-sm disabled:opacity-40">
            <Plus size={13} /> Tambah Item
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Component ─────────────────────────────────────────────────────────
export default function Stock() {
  const [items, setItems] = useState(() =>
    initialStock.map(s => ({ ...s }))
  );
  const [filter, setFilter] = useState('all');
  const [tambahStokTarget, setTambahStokTarget] = useState(null);
  const [editThresholdTarget, setEditThresholdTarget] = useState(null);
  const [showTambahItem, setShowTambahItem] = useState(null);
  const [toast, setToast] = useState(null);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function handleTambahStok(id, added, note) {
    setItems(prev => prev.map(s => {
      if (s.id !== id) return s;
      const newQty = s.qty + added;
      return { ...s, qty: newQty, status: computeStatus(newQty, s.threshold), lastUpdate: '2026-05-21 ' + new Date().toTimeString().slice(0, 5) };
    }));
    showToast(`Stok berhasil ditambahkan${note ? ' · ' + note : ''}`);
  }

  function handleEditThreshold(id, newThreshold) {
    setItems(prev => prev.map(s => {
      if (s.id !== id) return s;
      return { ...s, threshold: newThreshold, status: computeStatus(s.qty, newThreshold) };
    }));
    showToast('Threshold berhasil diperbarui');
  }

  function handleTambahItem(data) {
    const newId = Math.max(...items.map(s => s.id)) + 1;
    const newItem = {
      id: newId,
      ...data,
      status: computeStatus(data.qty, data.threshold),
      lastUpdate: '2026-05-21 ' + new Date().toTimeString().slice(0, 5),
    };
    setItems(prev => [...prev, newItem]);
    showToast('Item stok baru berhasil ditambahkan');
  }

  const critical = items.filter(s => s.status === 'critical').length;
  const low = items.filter(s => s.status === 'low').length;

  const filtered = items.filter(s =>
    filter === 'all' || s.status === filter || (filter === 'alert' && s.status !== 'ok')
  );

  return (
    <div>
      <PageHeader
        breadcrumb={['Stok', 'Monitor Stok Semua Pasien']}
        actions={
          <div className="flex gap-2">
            <button onClick={() => setShowTambahItem(true)} className="odoo-btn text-sm">
              <Plus size={13} /> Tambah Item Stok
            </button>
            <button className="odoo-btn-outline text-sm"><Bell size={13} /> Kirim Reminder</button>
          </div>
        }
      />

      <div className="p-6 space-y-4">
        {/* KPI */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Stok Kritis</p>
                <p className="text-2xl font-bold text-red-600 mt-1">{critical}</p>
                <p className="text-xs text-gray-400 mt-0.5">Perlu segera diisi</p>
              </div>
              <AlertTriangle size={28} className="text-red-300" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Stok Rendah</p>
                <p className="text-2xl font-bold text-yellow-500 mt-1">{low}</p>
                <p className="text-xs text-gray-400 mt-0.5">Perlu perhatian</p>
              </div>
              <Package size={28} className="text-yellow-300" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500 uppercase font-medium">Stok Aman</p>
                <p className="text-2xl font-bold text-green-600 mt-1">{items.filter(s => s.status === 'ok').length}</p>
                <p className="text-xs text-gray-400 mt-0.5">Tidak perlu tindakan</p>
              </div>
              <Package size={28} className="text-green-300" />
            </div>
          </div>
        </div>

        {/* Alert banner */}
        {(critical > 0 || low > 0) && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertTriangle className="text-red-500 flex-shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-sm font-semibold text-red-700">{critical} stok kritis · {low} stok rendah</p>
              <p className="text-xs text-red-600 mt-0.5">
                {items.filter(s => s.status === 'critical').map(s => `${s.item} (${s.patientName})`).join(' · ')}.
                {' '}NOK sudah dinotifikasi otomatis. Pastikan caregiver segera menambah stok.
              </p>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
            {[['all', 'Semua'], ['alert', 'Perlu Tindakan'], ['critical', 'Kritis'], ['low', 'Rendah'], ['ok', 'Aman']].map(([val, label]) => (
              <button key={val} onClick={() => setFilter(val)}
                className={`px-3 py-1.5 text-xs font-medium rounded-full transition-colors ${filter === val ? 'text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                style={filter === val ? { background: '#714B67' } : {}}>
                {label}
                {val === 'all' && <span className="ml-1 text-gray-400 font-normal">{items.length}</span>}
                {val === 'critical' && critical > 0 && <span className="ml-1 bg-red-500 text-white rounded-full text-[10px] px-1">{critical}</span>}
                {val === 'low' && low > 0 && <span className="ml-1 bg-yellow-500 text-white rounded-full text-[10px] px-1">{low}</span>}
              </button>
            ))}
          </div>

          <table className="odoo-table">
            <thead>
              <tr>
                <th>Tipe</th>
                <th>Item</th>
                <th>Pasien</th>
                <th>Caregiver</th>
                <th>Stok Saat Ini</th>
                <th>Threshold</th>
                <th>Status</th>
                <th>Update Terakhir</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td className="text-lg">{typeIcon[s.type] || '📦'} <span className="text-xs text-gray-500">{s.type}</span></td>
                  <td className="font-medium text-gray-800">{s.item}</td>
                  <td className="text-gray-600">{s.patientName}</td>
                  <td className="text-gray-600">{s.caregiver}</td>
                  <td>
                    <span className={`font-bold text-sm ${s.status === 'critical' ? 'text-red-600' : s.status === 'low' ? 'text-yellow-600' : 'text-green-600'}`}>
                      {s.qty} {s.unit}
                    </span>
                  </td>
                  <td className="text-gray-500 text-xs">Min. {s.threshold} {s.unit}</td>
                  <td><Badge status={s.status} label={s.status === 'ok' ? 'Aman' : s.status === 'critical' ? 'Kritis' : 'Rendah'} /></td>
                  <td className="text-gray-400 text-xs">{s.lastUpdate}</td>
                  <td>
                    <div className="flex gap-1 flex-wrap">
                      <button
                        onClick={() => setTambahStokTarget(s)}
                        className="text-xs px-2 py-1 rounded border border-purple-200 text-purple-700 hover:bg-purple-50 flex items-center gap-1">
                        <Plus size={10} /> Tambah Stok
                      </button>
                      {s.status !== 'ok' && (
                        <button className="text-xs px-2 py-1 rounded border border-orange-200 text-orange-600 hover:bg-orange-50 flex items-center gap-1">
                          <Bell size={10} /> Notif NOK
                        </button>
                      )}
                      <button
                        onClick={() => setEditThresholdTarget(s)}
                        className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">
                        Edit Threshold
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={9} className="text-center text-gray-400 py-8 text-sm">Tidak ada item stok untuk filter ini.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {tambahStokTarget && (
        <TambahStokModal
          item={tambahStokTarget}
          onClose={() => setTambahStokTarget(null)}
          onSave={handleTambahStok}
        />
      )}
      {editThresholdTarget && (
        <EditThresholdModal
          item={editThresholdTarget}
          onClose={() => setEditThresholdTarget(null)}
          onSave={handleEditThreshold}
        />
      )}
      {showTambahItem && (
        <TambahItemModal
          onClose={() => setShowTambahItem(null)}
          onSave={handleTambahItem}
        />
      )}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-gray-900 text-white text-sm px-4 py-3 rounded-lg shadow-xl flex items-center gap-2 z-50">
          <CheckCircle size={15} className="text-green-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
