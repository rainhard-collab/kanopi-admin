import { useState } from 'react';
import { Search, Plus, X, Info } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { patients } from '../data/mockData';

const CATEGORIES = ['Vital', 'Obat', 'Makan', 'Aktivitas', 'Lainnya'];
const catStyle = {
  Vital: 'bg-blue-50 border-blue-200 text-blue-700',
  Obat: 'bg-green-50 border-green-200 text-green-700',
  Makan: 'bg-yellow-50 border-yellow-200 text-yellow-700',
  Aktivitas: 'bg-purple-50 border-purple-200 text-purple-700',
  Lainnya: 'bg-gray-50 border-gray-200 text-gray-700',
};
const statusStyle = {
  Selesai: 'text-green-600',
  Terjadwal: 'text-blue-600',
  Terlewat: 'text-red-500',
};

// Generate Mon–Sun for current week
function getCurrentWeek() {
  const today = new Date();
  const day = today.getDay(); // 0=Sun
  const monday = new Date(today);
  monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

const DAYS_ID = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

const baseRoutine = [
  { time: '07:00', label: 'Cek Vital Pagi', category: 'Vital' },
  { time: '07:30', label: 'Pemberian Obat Pagi', category: 'Obat' },
  { time: '08:00', label: 'Sarapan', category: 'Makan' },
  { time: '12:00', label: 'Makan Siang', category: 'Makan' },
  { time: '17:00', label: 'Cek Vital Sore', category: 'Vital' },
  { time: '19:00', label: 'Makan Malam', category: 'Makan' },
  { time: '21:00', label: 'Pemberian Obat Malam', category: 'Obat' },
];

function getTaskStatus(weekDay, taskIdx) {
  const today = new Date();
  const isToday = weekDay.toDateString() === today.toDateString();
  const isPast = weekDay < new Date(today.setHours(0, 0, 0, 0));
  if (isPast) return taskIdx === 3 ? 'Terlewat' : 'Selesai';
  if (isToday) return taskIdx < 2 ? 'Selesai' : 'Terjadwal';
  return 'Terjadwal';
}

// Add Activity Modal
function AddActivityModal({ patientName, onClose, onSave }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    time: '08:00', action: '', category: 'Vital', note: '',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.action.trim().length > 0;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Tambah Aktivitas — {patientName}</h3>
          <button onClick={onClose}><X size={16} className="text-gray-400" /></button>
        </div>
        <div className="p-5 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tanggal *</label>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Jam *</label>
              <input type="time" value={form.time} onChange={e => set('time', e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tindakan *</label>
            <input value={form.action} onChange={e => set('action', e.target.value)}
              placeholder="Contoh: Fisioterapi, Kontrol dokter, Latihan berjalan"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Kategori</label>
            <select value={form.category} onChange={e => set('category', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Catatan (opsional)</label>
            <textarea value={form.note} onChange={e => set('note', e.target.value)}
              rows={2} placeholder="Catatan tambahan..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400 resize-none" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline text-sm">Batal</button>
          <button onClick={() => { if (valid) { onSave(form); onClose(); } }}
            disabled={!valid} className="odoo-btn text-sm disabled:opacity-40">
            <Plus size={13} /> Tambah Aktivitas
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Schedule() {
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showAddActivity, setShowAddActivity] = useState(false);
  const [extraActivities, setExtraActivities] = useState([]);

  const activePats = patients.filter(p =>
    (p.status === 'active' || p.status === 'trial') &&
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const weekDays = getCurrentWeek();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function handleAddActivity(data) {
    setExtraActivities(prev => [...prev, { ...data, patientId: selectedPatient.id }]);
  }

  return (
    <div>
      <PageHeader
        breadcrumb={['Jadwal Aktivitas', 'Kelola Jadwal Per Pasien']}
        actions={
          selectedPatient && (
            <button className="odoo-btn" onClick={() => setShowAddActivity(true)}>
              <Plus size={14} /> Tambah Aktivitas
            </button>
          )
        }
      />

      <div className="p-6 flex gap-4 h-full">
        {/* ── Patient List ── */}
        <div className="w-72 flex-shrink-0">
          <div className="bg-white rounded-lg border border-gray-100 h-full">
            <div className="flex items-center gap-2 px-3 py-3 border-b border-gray-100">
              <Search size={14} className="text-gray-400" />
              <input value={search} onChange={e => setSearch(e.target.value)}
                className="flex-1 text-sm outline-none placeholder-gray-400"
                placeholder="Cari pasien..." />
            </div>
            <div className="divide-y divide-gray-50">
              {activePats.map(p => (
                <div key={p.id}
                  onClick={() => setSelectedPatient(p)}
                  className={`px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${selectedPatient?.id === p.id ? 'bg-purple-50' : ''}`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{p.name}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{p.caregiver}</p>
                      <p className="text-xs text-gray-400">{p.center}</p>
                    </div>
                    <Badge status={p.status} />
                  </div>
                </div>
              ))}
              {activePats.length === 0 && (
                <p className="text-xs text-gray-400 text-center py-6">Tidak ada pasien ditemukan.</p>
              )}
            </div>
          </div>
        </div>

        {/* ── Weekly Schedule Grid ── */}
        <div className="flex-1 min-w-0">
          {selectedPatient ? (
            <div className="bg-white rounded-lg border border-gray-100">
              <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-gray-800">{selectedPatient.name}</h2>
                  <p className="text-xs text-gray-500 mt-0.5">Jadwal minggu ini · {selectedPatient.caregiver}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-blue-600 bg-blue-50 px-3 py-1.5 rounded-lg">
                  <Info size={12} />
                  Aktivitas yang ditambahkan akan tersinkron ke Caregiver App
                </div>
              </div>

              <div className="p-4 overflow-x-auto">
                <div className="grid grid-cols-7 gap-2 min-w-max">
                  {weekDays.map((day, dayIdx) => {
                    const isToday = day.toDateString() === new Date().toDateString();
                    const isPast = day < today;
                    const dayStr = day.toISOString().split('T')[0];
                    const extras = extraActivities.filter(
                      e => e.patientId === selectedPatient.id && e.date === dayStr
                    );

                    return (
                      <div key={dayIdx} style={{ width: 148 }}
                        className={`rounded-lg border ${isToday ? 'border-purple-300' : 'border-gray-100'}`}>
                        {/* Day header */}
                        <div className={`px-2 py-2 rounded-t-lg text-center ${isToday ? 'bg-purple-700' : isPast ? 'bg-gray-100' : 'bg-gray-50'}`}>
                          <p className={`text-xs font-bold ${isToday ? 'text-white' : 'text-gray-500'}`}>
                            {DAYS_ID[dayIdx]}
                          </p>
                          <p className={`text-sm font-bold ${isToday ? 'text-white' : 'text-gray-700'}`}>
                            {day.getDate()} {day.toLocaleDateString('id-ID', { month: 'short' })}
                          </p>
                        </div>

                        {/* Tasks */}
                        <div className="p-1.5 space-y-1">
                          {baseRoutine.map((task, ti) => {
                            const status = getTaskStatus(day, ti);
                            return (
                              <div key={ti} className={`border rounded px-2 py-1.5 text-xs ${catStyle[task.category]}`}>
                                <div className="flex items-center justify-between">
                                  <span className="font-semibold">{task.time}</span>
                                  <span className={`text-xs ${statusStyle[status]}`} style={{ fontSize: 10 }}>
                                    {status === 'Selesai' ? '✓' : status === 'Terlewat' ? '!' : '◷'}
                                  </span>
                                </div>
                                <p className="leading-tight mt-0.5">{task.label}</p>
                              </div>
                            );
                          })}
                          {/* Extra activities */}
                          {extras.map((e, ei) => (
                            <div key={ei} className={`border rounded px-2 py-1.5 text-xs ${catStyle[e.category] || catStyle['Lainnya']}`}>
                              <div className="flex items-center justify-between">
                                <span className="font-semibold">{e.time}</span>
                                <span className="text-blue-600" style={{ fontSize: 10 }}>◷</span>
                              </div>
                              <p className="leading-tight mt-0.5">{e.action}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Legend */}
              <div className="px-5 py-3 border-t border-gray-100 flex items-center gap-4">
                <span className="text-xs text-gray-500 font-medium">Kategori:</span>
                {Object.entries(catStyle).slice(0, 4).map(([cat, cls]) => (
                  <span key={cat} className={`text-xs px-2 py-0.5 rounded border ${cls}`}>{cat}</span>
                ))}
                <span className="text-xs text-gray-400 ml-auto">
                  ✓ Selesai · ◷ Terjadwal · ! Terlewat
                </span>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-100 h-64 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <Search size={32} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">Pilih pasien untuk melihat jadwal aktivitas</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showAddActivity && selectedPatient && (
        <AddActivityModal
          patientName={selectedPatient.name}
          onClose={() => setShowAddActivity(false)}
          onSave={handleAddActivity}
        />
      )}
    </div>
  );
}
