import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft, Edit, Phone, MessageCircle, Video, Star, FileText, Pill,
  ClipboardList, Activity, Printer, Plus, X, Download, Eye, Calendar
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { patients, medications, contracts, carePlans } from '../data/mockData';

const TABS = ['Profil', 'Care Plan', 'Obat-obatan', 'Kontrak & Layanan', 'Log Aktivitas', 'Jadwal', 'Lampiran'];
const LOG_FILTERS = ['Semua', 'Vital', 'Obat', 'Makan', 'Aktivitas', 'Mood', 'Fasilitas', 'Toilet', 'Tidur'];

// Generate 7-day schedule from today
function getWeekDays() {
  const days = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
}

const routineTasks = [
  { time: '07:00', label: 'Cek Vital Pagi', category: 'Vital' },
  { time: '07:30', label: 'Pemberian Obat Pagi', category: 'Obat' },
  { time: '08:00', label: 'Sarapan', category: 'Makan' },
  { time: '12:00', label: 'Makan Siang', category: 'Makan' },
  { time: '17:00', label: 'Cek Vital Sore', category: 'Vital' },
  { time: '21:00', label: 'Pemberian Obat Malam', category: 'Obat' },
];

const catTaskColor = {
  Vital: 'bg-blue-50 border-blue-200 text-blue-700',
  Obat: 'bg-green-50 border-green-200 text-green-700',
  Makan: 'bg-yellow-50 border-yellow-200 text-yellow-700',
};

const mockDocs = [
  { name: 'Lab_Darah_Apr2026.pdf', type: 'PDF', date: '2026-04-15', uploader: 'Koordinator Jakarta', size: '1.2 MB' },
  { name: 'Resep_Amlodipine.jpg', type: 'JPG', date: '2026-03-20', uploader: 'Fitri Handayani (CG)', size: '340 KB' },
  { name: 'Hasil_EKG_Mar2026.pdf', type: 'PDF', date: '2026-03-05', uploader: 'Admin Kanopi', size: '2.1 MB' },
];

// Add Schedule Modal
function AddScheduleModal({ onClose, onSave }) {
  const [form, setForm] = useState({ date: '', time: '', action: '', note: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.date && form.time && form.action;
  function handleSave() {
    if (!valid) return;
    onSave(form);
    onClose();
  }
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800 text-sm">Tambah Jadwal</h3>
          <button onClick={onClose}><X size={16} className="text-gray-400" /></button>
        </div>
        <div className="p-5 space-y-3">
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tanggal *</label>
            <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Waktu *</label>
            <input type="time" value={form.time} onChange={e => set('time', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Tindakan *</label>
            <input value={form.action} onChange={e => set('action', e.target.value)}
              placeholder="Contoh: Fisioterapi, Kontrol dokter..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Catatan</label>
            <input value={form.note} onChange={e => set('note', e.target.value)}
              placeholder="Opsional"
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-5 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline text-sm">Batal</button>
          <button onClick={handleSave} disabled={!valid} className="odoo-btn text-sm disabled:opacity-40">Tambah</button>
        </div>
      </div>
    </div>
  );
}

export default function MemberDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState('Profil');
  const [logFilter, setLogFilter] = useState('Semua');
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [extraSchedules, setExtraSchedules] = useState([]);

  const patient = patients.find(p => p.id === parseInt(id));
  if (!patient) return <div className="p-6 text-gray-500">Pasien tidak ditemukan.</div>;

  const meds = medications.filter(m => m.patientId === patient.id);
  const contract = contracts.find(c => c.patientId === patient.id);
  const carePlan = carePlans.find(c => c.patientId === patient.id);

  const logs = [
    { time: '2026-05-21 11:30', cg: 'Fitri Handayani', action: 'Input vital: BP 165/95 mmHg, SpO2 97%, Suhu 36.8°C, Nadi 82', category: 'Vital' },
    { time: '2026-05-21 09:00', cg: 'Fitri Handayani', action: 'Pemberian obat pagi: Amlodipine ✓, Aspirin ✓, Atorvastatin (malam)', category: 'Obat' },
    { time: '2026-05-21 07:30', cg: 'Fitri Handayani', action: 'Input sarapan: Bubur ayam, habis 80%. Cairan: 250ml air putih', category: 'Makan' },
    { time: '2026-05-20 21:00', cg: 'Fitri Handayani', action: 'Tidur malam pukul 21:00, bangun 05:30, kualitas baik, tidak ada keluhan', category: 'Tidur' },
    { time: '2026-05-20 19:30', cg: 'Fitri Handayani', action: 'BAK 4x, BAB 1x normal, konsistensi baik', category: 'Toilet' },
    { time: '2026-05-20 17:00', cg: 'Fitri Handayani', action: 'Olahraga: Jalan kaki 15 menit, bantuan minimal', category: 'Aktivitas' },
    { time: '2026-05-20 15:30', cg: 'Fitri Handayani', action: 'Membersihkan kamar, mengganti sprei, membersihkan kamar mandi', category: 'Fasilitas' },
    { time: '2026-05-20 15:00', cg: 'Fitri Handayani', action: 'Input vital sore: BP 158/88 mmHg, SpO2 96%', category: 'Vital' },
    { time: '2026-05-20 12:30', cg: 'Fitri Handayani', action: 'Mood: Baik. Alertness: Waspada. Pain: Tidak ada', category: 'Mood' },
  ];

  const catColor = {
    Vital: 'badge-blue', Obat: 'badge-green', Makan: 'badge-yellow',
    Aktivitas: 'badge-purple', Mood: 'badge-orange',
    Fasilitas: 'badge-gray', Toilet: 'badge-blue', Tidur: 'badge-purple',
  };

  const filteredLogs = logFilter === 'Semua' ? logs : logs.filter(l => l.category === logFilter);

  const weekDays = getWeekDays();

  return (
    <div>
      <PageHeader
        breadcrumb={['Anggota', 'Daftar Anggota', patient.name]}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm" onClick={() => navigate('/members')}>
              <ArrowLeft size={13} /> Kembali
            </button>
            <button className="odoo-btn text-sm"><Edit size={13} /> Edit Profil</button>
          </div>
        }
      />

      <div className="p-6 space-y-4">
        {/* Profile Card */}
        <div className="bg-white rounded-lg border border-gray-100 p-5">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold"
                style={{ background: '#714B67' }}>
                {patient.name.charAt(0)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-bold text-gray-800">{patient.name}</h2>
                  {patient.id % 2 === 1 && <Star size={16} className="text-yellow-500 fill-yellow-500" title="VIP" />}
                </div>
                <p className="text-sm text-gray-500 mt-0.5">{patient.age} tahun · {patient.gender} · {patient.religion}</p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge status={patient.status} />
                  <span className={`badge ${patient.serviceType === 'Live-In' ? 'badge-purple' : 'badge-blue'}`}>{patient.serviceType}</span>
                  {patient.id % 2 === 1 && <span className="badge badge-purple">VIP</span>}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-1 text-right">
              <p className="text-xs text-gray-500">Caregiver Aktif</p>
              <p className="text-sm font-medium text-gray-700">{patient.caregiver}</p>
              <div className="flex gap-1.5 mt-1">
                <button className="w-7 h-7 rounded-full flex items-center justify-center bg-green-100 text-green-600"><Phone size={13} /></button>
                <button className="w-7 h-7 rounded-full flex items-center justify-center bg-blue-100 text-blue-600"><MessageCircle size={13} /></button>
                <button className="w-7 h-7 rounded-full flex items-center justify-center bg-purple-100 text-purple-600"><Video size={13} /></button>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
            {[
              { label: `${meds.length} Obat Aktif`, icon: Pill, color: '#714B67' },
              { label: '1 Care Plan', icon: ClipboardList, color: '#17a2b8' },
              { label: '1 Kontrak', icon: FileText, color: '#28a745' },
              { label: '23 Log (7 hari)', icon: Activity, color: '#ffc107' },
            ].map(({ label, icon: Icon, color }) => (
              <button key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium hover:bg-gray-50 transition-colors"
                style={{ color, borderColor: color + '40' }}>
                <Icon size={13} /> {label}
              </button>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="flex border-b border-gray-100 overflow-x-auto">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap"
                style={{ borderColor: tab === t ? '#714B67' : 'transparent', color: tab === t ? '#714B67' : '#666' }}>
                {t}
              </button>
            ))}
          </div>

          <div className="p-5">
            {/* ── PROFIL ── */}
            {tab === 'Profil' && (
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                {[
                  ['Diagnosis', patient.diagnosis], ['No. BPJS', patient.bpjs],
                  ['Bahasa', patient.language], ['Agama', patient.religion],
                  ['Diet', patient.diet], ['Alergi', patient.allergy],
                  ['No. Telepon', patient.phone], ['Kontak Darurat', patient.emergency],
                  ['Pusat/Area', patient.center], ['Caregiver', patient.caregiver],
                ].map(([label, value]) => (
                  <div key={label}>
                    <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">{label}</p>
                    <p className="text-sm text-gray-700 mt-0.5">{value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* ── OBAT ── */}
            {tab === 'Obat-obatan' && (
              <table className="odoo-table">
                <thead><tr><th>Nama Obat</th><th>Dosis</th><th>Jadwal</th><th>Indikasi</th><th>Stok</th><th>Status</th></tr></thead>
                <tbody>
                  {meds.length > 0 ? meds.map(m => (
                    <tr key={m.id}>
                      <td className="font-medium text-gray-800">{m.drug}</td>
                      <td className="text-gray-600">{m.dosage}</td>
                      <td className="text-gray-600">{m.schedule}</td>
                      <td className="text-gray-600">{m.indication}</td>
                      <td><span className={`badge ${m.stock < 7 ? 'badge-red' : 'badge-green'}`}>{m.stock} {m.unit}</span></td>
                      <td><Badge status={m.status} /></td>
                    </tr>
                  )) : <tr><td colSpan={6} className="text-center text-gray-400 py-6">Belum ada obat terdaftar</td></tr>}
                </tbody>
              </table>
            )}

            {/* ── CARE PLAN ── */}
            {tab === 'Care Plan' && carePlan && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                    <p className="text-xs font-bold text-blue-700 uppercase mb-2">Monitoring Vital</p>
                    <p className="text-sm text-gray-700">Frekuensi: <strong>{carePlan.vitalFrequency}</strong></p>
                    <div className="mt-2 space-y-1 text-xs text-gray-600">
                      <p>BP Threshold: <strong>{carePlan.bpThreshold} mmHg</strong></p>
                      <p>SpO2 Min: <strong>{carePlan.spo2Threshold}%</strong></p>
                      <p>Suhu Max: <strong>{carePlan.tempThreshold}°C</strong></p>
                      <p>Nadi Max: <strong>{carePlan.pulseThreshold} bpm</strong></p>
                    </div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                    <p className="text-xs font-bold text-green-700 uppercase mb-2">Mobilitas & Olahraga</p>
                    <p className="text-sm text-gray-700">{carePlan.mobility}</p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                    <p className="text-xs font-bold text-purple-700 uppercase mb-2">Kognitif</p>
                    <p className="text-sm text-gray-700">{carePlan.cognitive}</p>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                    <p className="text-xs font-bold text-yellow-700 uppercase mb-2">Manajemen Obat</p>
                    <p className="text-sm text-gray-700">{carePlan.medication}</p>
                  </div>
                </div>
                <button className="odoo-btn odoo-btn-sm"><Edit size={12} /> Edit Care Plan</button>
              </div>
            )}

            {/* ── KONTRAK ── */}
            {tab === 'Kontrak & Layanan' && contract && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {[
                    ['Tipe Kontrak', contract.type], ['Durasi', contract.duration],
                    ['Tanggal Mulai', contract.startDate], ['Tanggal Selesai', contract.endDate],
                    ['Billing', contract.billing], ['Caregiver', contract.caregiver],
                  ].map(([label, value]) => (
                    <div key={label} className="p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-400 uppercase font-medium">{label}</p>
                      <p className="text-sm font-medium text-gray-700 mt-0.5">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <Badge status={contract.status} />
                  <button className="odoo-btn odoo-btn-sm">Perpanjang Kontrak</button>
                  {contract.status !== 'expired' && <button className="odoo-btn odoo-btn-sm odoo-btn-danger">Hentikan Layanan</button>}
                </div>
              </div>
            )}

            {/* ── LOG AKTIVITAS (W08) ── */}
            {tab === 'Log Aktivitas' && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {LOG_FILTERS.map(f => (
                      <button key={f} onClick={() => setLogFilter(f)}
                        className={`filter-chip text-xs ${logFilter === f ? 'bg-purple-700 text-white' : ''}`}
                        style={logFilter === f ? { background: '#714B67', color: 'white' } : {}}>
                        {f}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => window.print()}
                    className="odoo-btn-outline text-xs flex items-center gap-1.5">
                    <Printer size={12} /> Cetak Log
                  </button>
                </div>
                <table className="odoo-table">
                  <thead><tr><th>Waktu</th><th>Caregiver</th><th>Aktivitas</th><th>Kategori</th></tr></thead>
                  <tbody>
                    {filteredLogs.map((l, i) => (
                      <tr key={i}>
                        <td className="text-gray-500 whitespace-nowrap">{l.time}</td>
                        <td className="text-gray-700">{l.cg}</td>
                        <td className="text-gray-700">{l.action}</td>
                        <td><span className={`badge ${catColor[l.category] || 'badge-gray'}`}>{l.category}</span></td>
                      </tr>
                    ))}
                    {filteredLogs.length === 0 && (
                      <tr><td colSpan={4} className="text-center text-gray-400 py-6">Tidak ada log untuk kategori ini.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}

            {/* ── JADWAL (W07) ── */}
            {tab === 'Jadwal' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
                    <Calendar size={15} /> Jadwal 7 Hari ke Depan
                  </h3>
                  <button onClick={() => setShowAddSchedule(true)} className="odoo-btn odoo-btn-sm">
                    <Plus size={12} /> Tambah Jadwal
                  </button>
                </div>
                <div className="grid grid-cols-7 gap-2 overflow-x-auto">
                  {weekDays.map((day, idx) => {
                    const isToday = idx === 0;
                    const isPast = false;
                    const extraToday = extraSchedules.filter(e => e.date === day.toISOString().split('T')[0]);
                    return (
                      <div key={idx} className={`rounded-lg border ${isToday ? 'border-purple-300 bg-purple-50' : 'border-gray-100 bg-white'}`}>
                        <div className={`px-2 py-2 text-center border-b ${isToday ? 'border-purple-200' : 'border-gray-100'}`}>
                          <p className="text-xs font-bold" style={{ color: isToday ? '#714B67' : '#888' }}>
                            {day.toLocaleDateString('id-ID', { weekday: 'short' })}
                          </p>
                          <p className={`text-sm font-bold ${isToday ? 'text-purple-700' : 'text-gray-700'}`}>
                            {day.getDate()}
                          </p>
                        </div>
                        <div className="p-1.5 space-y-1">
                          {routineTasks.map((task, ti) => {
                            const status = idx === 0 && ti < 2 ? 'Selesai' : idx === 0 ? 'Terjadwal' : idx < 0 ? 'Terlewat' : 'Terjadwal';
                            return (
                              <div key={ti} className={`border rounded px-1.5 py-1 text-xs ${catTaskColor[task.category] || 'bg-gray-50 border-gray-200 text-gray-600'}`}>
                                <p className="font-medium">{task.time}</p>
                                <p className="text-xs leading-tight">{task.label}</p>
                              </div>
                            );
                          })}
                          {extraToday.map((e, ei) => (
                            <div key={ei} className="border rounded px-1.5 py-1 text-xs bg-orange-50 border-orange-200 text-orange-700">
                              <p className="font-medium">{e.time}</p>
                              <p className="text-xs leading-tight">{e.action}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── LAMPIRAN (W07) ── */}
            {tab === 'Lampiran' && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700 text-sm">Dokumen & Lampiran</h3>
                  <button className="odoo-btn odoo-btn-sm"><Plus size={12} /> Upload Dokumen</button>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {mockDocs.map((doc, i) => (
                    <div key={i} className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 transition-colors">
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${doc.type === 'PDF' ? 'bg-red-100' : 'bg-blue-100'}`}>
                          <FileText size={18} className={doc.type === 'PDF' ? 'text-red-600' : 'text-blue-600'} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-800 truncate">{doc.name}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{doc.size}</p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <p className="text-xs text-gray-500">Upload: {doc.date}</p>
                        <p className="text-xs text-gray-500">Oleh: {doc.uploader}</p>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button className="flex-1 text-xs px-2 py-1.5 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-1">
                          <Eye size={11} /> Lihat
                        </button>
                        <button className="flex-1 text-xs px-2 py-1.5 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center gap-1">
                          <Download size={11} /> Unduh
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {showAddSchedule && (
        <AddScheduleModal
          onClose={() => setShowAddSchedule(false)}
          onSave={data => setExtraSchedules(prev => [...prev, data])}
        />
      )}
    </div>
  );
}
