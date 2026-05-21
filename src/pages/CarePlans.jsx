import { useState } from 'react';
import { Plus, Search, Edit, Copy, X, FileText } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { carePlans, patients } from '../data/mockData';

const NOTE_CATS = ['Klinis', 'Nutrisi', 'Kognitif', 'Umum'];
const noteCatColor = { Klinis: 'badge-blue', Nutrisi: 'badge-green', Kognitif: 'badge-purple', Umum: 'badge-gray' };

const mockProgressNotes = {
  1: [
    { date: '2026-05-19', author: 'Koordinator Jakarta', category: 'Klinis', note: 'BP pasien cenderung fluktuatif minggu ini. Sudah dikonsultasikan ke dokter, dosis Amlodipine ditambah jadi 10mg. Pantau ketat 3 hari ke depan.' },
    { date: '2026-05-10', author: 'Nurse Supervisor 1', category: 'Nutrisi', note: 'Nafsu makan meningkat setelah diet bubur diganti nasi tim lembek. Berat badan naik 0.5kg. Caregiver diminta konsisten dengan jadwal makan 3x sehari + 2 snack.' },
    { date: '2026-04-28', author: 'Koordinator Jakarta', category: 'Umum', note: 'Pasien terlihat lebih ceria dan komunikatif. NOK melaporkan pasien sering minta video call. Pertimbangkan menambah jadwal aktivitas sosial.' },
  ],
  2: [
    { date: '2026-05-18', author: 'Koordinator Jakarta', category: 'Klinis', note: 'Stok Metformin kritis. Sudah koordinasi dengan NOK untuk pembelian segera. Gula darah terakhir 185 mg/dL, masih di atas normal.' },
    { date: '2026-05-05', author: 'Nurse Supervisor 1', category: 'Kognitif', note: 'Pasien menunjukkan peningkatan dalam latihan memori. Dapat mengingat nama 5 anggota keluarga dengan benar. Lanjutkan program 2x seminggu.' },
  ],
};

// Progress Note Modal
function AddNoteModal({ patientName, onClose, onSave }) {
  const [form, setForm] = useState({
    date: '2026-05-21', category: 'Klinis',
    note: '', author: 'Koordinator Jakarta',
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const valid = form.note.length >= 20;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-800">Tulis Progress Note — {patientName}</h3>
          <button onClick={onClose}><X size={16} className="text-gray-400" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tanggal</label>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Kategori</label>
              <select value={form.category} onChange={e => set('category', e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
                {NOTE_CATS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Catatan * (min. 20 karakter)</label>
            <textarea value={form.note} onChange={e => set('note', e.target.value)}
              rows={4} placeholder="Tulis catatan progress pasien..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400 resize-none" />
            <p className={`text-xs mt-1 ${form.note.length < 20 ? 'text-red-400' : 'text-green-600'}`}>
              {form.note.length} karakter {form.note.length < 20 ? `(kurang ${20 - form.note.length})` : '✓'}
            </p>
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1">Ditulis oleh</label>
            <input value={form.author} onChange={e => set('author', e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline">Batal</button>
          <button onClick={() => { if (valid) { onSave(form); onClose(); } }}
            disabled={!valid} className="odoo-btn disabled:opacity-40">Simpan Note</button>
        </div>
      </div>
    </div>
  );
}

export default function CarePlans() {
  const [selected, setSelected] = useState(null);
  const [showEdit, setShowEdit] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);
  const [extraNotes, setExtraNotes] = useState({});

  const plan = selected ? carePlans.find(c => c.id === selected) : null;
  const selectedPatient = selected ? patients.find(p => p.id === selected) : null;

  const notes = [
    ...(extraNotes[selected] || []),
    ...(mockProgressNotes[selected] || []),
  ];

  function handleSaveNote(data) {
    setExtraNotes(prev => ({
      ...prev,
      [selected]: [data, ...(prev[selected] || [])],
    }));
  }

  return (
    <div>
      <PageHeader
        breadcrumb={['Care Plan', 'Daftar Care Plan']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm">Import Template</button>
            <button className="odoo-btn"><Plus size={14} /> Buat Care Plan</button>
          </div>
        }
      />

      <div className="p-6">
        <div className="flex gap-4">
          {/* Patient list */}
          <div className="w-80 flex-shrink-0">
            <div className="bg-white rounded-lg border border-gray-100">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-100">
                <Search size={14} className="text-gray-400" />
                <input className="flex-1 text-sm outline-none placeholder-gray-400" placeholder="Cari pasien..." />
              </div>
              <div className="divide-y divide-gray-50">
                {patients.map(p => {
                  const cp = carePlans.find(c => c.patientId === p.id);
                  return (
                    <div key={p.id}
                      className={`px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${selected === p.id ? 'bg-purple-50' : ''}`}
                      onClick={() => setSelected(p.id)}>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-800">{p.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{p.diagnosis.split(',')[0]}</p>
                        </div>
                        {cp ? <Badge status="active" /> : <span className="badge badge-gray">Belum Ada</span>}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detail + Progress Notes */}
          <div className="flex-1 space-y-4">
            {plan ? (
              <>
                <div className="bg-white rounded-lg border border-gray-100">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <div>
                      <h2 className="font-semibold text-gray-800">{plan.patientName}</h2>
                      <p className="text-xs text-gray-500 mt-0.5">Care Plan · Diperbarui: {plan.lastUpdated}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="odoo-btn-outline text-sm"><Copy size={13} /> Salin Template</button>
                      <button className="odoo-btn text-sm" onClick={() => setShowEdit(true)}><Edit size={13} /> Edit</button>
                    </div>
                  </div>

                  <div className="p-5 space-y-6">
                    <section>
                      <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">V</span>
                        Monitoring Vital
                      </h3>
                      <div className="bg-blue-50 rounded-lg p-4 grid grid-cols-3 gap-4">
                        <div><p className="text-xs text-gray-500">Frekuensi Cek</p><p className="text-sm font-semibold text-gray-800 mt-1">{plan.vitalFrequency}</p></div>
                        <div><p className="text-xs text-gray-500">Threshold BP (Custom)</p><p className="text-sm font-semibold text-gray-800 mt-1">{plan.bpThreshold} mmHg</p><p className="text-xs text-blue-600 mt-0.5">Override default Kanopi</p></div>
                        <div><p className="text-xs text-gray-500">SpO2 Min</p><p className="text-sm font-semibold text-gray-800 mt-1">{plan.spo2Threshold}%</p></div>
                        <div><p className="text-xs text-gray-500">Suhu Max</p><p className="text-sm font-semibold text-gray-800 mt-1">{plan.tempThreshold}°C</p></div>
                        <div><p className="text-xs text-gray-500">Nadi Max</p><p className="text-sm font-semibold text-gray-800 mt-1">{plan.pulseThreshold} bpm</p></div>
                      </div>
                    </section>
                    <section>
                      <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">M</span>Mobilitas & Olahraga
                      </h3>
                      <div className="bg-green-50 rounded-lg p-4"><p className="text-sm text-gray-700">{plan.mobility}</p></div>
                    </section>
                    <section>
                      <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs">K</span>Kognitif
                      </h3>
                      <div className="bg-purple-50 rounded-lg p-4"><p className="text-sm text-gray-700">{plan.cognitive || 'Tidak ada program kognitif khusus'}</p></div>
                    </section>
                    <section>
                      <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-xs">O</span>Manajemen Obat
                      </h3>
                      <div className="bg-yellow-50 rounded-lg p-4"><p className="text-sm text-gray-700">{plan.medication}</p></div>
                    </section>
                  </div>
                </div>

                {/* ── Progress Notes (W12) ── */}
                <div className="bg-white rounded-lg border border-gray-100">
                  <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2">
                      <FileText size={15} /> Catatan Progress & Review
                    </h3>
                    <button className="odoo-btn odoo-btn-sm" onClick={() => setShowAddNote(true)}>
                      <Plus size={12} /> Tulis Progress Note
                    </button>
                  </div>
                  <div className="p-5">
                    {notes.length > 0 ? (
                      <div className="space-y-4">
                        {notes.map((n, i) => (
                          <div key={i} className="border border-gray-100 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <div className="flex items-center gap-2">
                                <span className={`badge ${noteCatColor[n.category] || 'badge-gray'}`}>{n.category}</span>
                                <span className="text-xs font-medium text-gray-700">{n.author}</span>
                              </div>
                              <span className="text-xs text-gray-400">{n.date}</span>
                            </div>
                            <p className="text-sm text-gray-700 leading-relaxed">{n.note}</p>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-gray-400">
                        <FileText size={32} className="mx-auto mb-2 opacity-30" />
                        <p className="text-sm">Belum ada catatan progress. Tulis yang pertama.</p>
                      </div>
                    )}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white rounded-lg border border-gray-100 h-64 flex items-center justify-center">
                <p className="text-sm text-gray-400">Pilih pasien untuk melihat care plan</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {showEdit && plan && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl p-6 max-h-screen overflow-y-auto">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Edit Care Plan — {plan.patientName}</h2>
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-600 uppercase mb-2">Threshold Vital (Custom)</p>
                <div className="grid grid-cols-2 gap-3">
                  {[['BP Threshold (mmHg)', plan.bpThreshold], ['SpO2 Min (%)', plan.spo2Threshold], ['Suhu Max (°C)', plan.tempThreshold], ['Nadi Max (bpm)', plan.pulseThreshold]].map(([label, val]) => (
                    <div key={label}>
                      <label className="block text-xs text-gray-500 mb-1">{label}</label>
                      <input defaultValue={val} className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Frekuensi Monitoring Vital</label>
                <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
                  <option>2x sehari (pagi & sore)</option><option>3x sehari</option><option>1x sehari</option><option>Setiap 4 jam</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Program Mobilitas</label>
                <textarea defaultValue={plan.mobility} className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" rows={2} />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Program Kognitif</label>
                <textarea defaultValue={plan.cognitive} className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" rows={2} />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button className="odoo-btn-outline" onClick={() => setShowEdit(false)}>Batal</button>
              <button className="odoo-btn" onClick={() => setShowEdit(false)}>Simpan Perubahan</button>
            </div>
          </div>
        </div>
      )}

      {showAddNote && plan && (
        <AddNoteModal
          patientName={plan.patientName}
          onClose={() => setShowAddNote(false)}
          onSave={handleSaveNote}
        />
      )}
    </div>
  );
}
