import { useState } from 'react';
import { Plus, Search, Edit, Copy } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { carePlans, patients } from '../data/mockData';

export default function CarePlans() {
  const [selected, setSelected] = useState(null);
  const [showEdit, setShowEdit] = useState(false);

  const plan = selected ? carePlans.find(c => c.id === selected) : null;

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
        <div className="flex gap-4 h-full">
          {/* List */}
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
                      onClick={() => setSelected(p.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-800">{p.name}</p>
                          <p className="text-xs text-gray-500 mt-0.5">{p.diagnosis.split(',')[0]}</p>
                        </div>
                        <div>
                          {cp ? <Badge status="active" /> : <span className="badge badge-gray">Belum Ada</span>}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Detail */}
          <div className="flex-1">
            {plan ? (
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
                  {/* Vitals */}
                  <section>
                    <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs">V</span>
                      Monitoring Vital
                    </h3>
                    <div className="bg-blue-50 rounded-lg p-4 grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-500">Frekuensi Cek</p>
                        <p className="text-sm font-semibold text-gray-800 mt-1">{plan.vitalFrequency}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Threshold BP (Custom)</p>
                        <p className="text-sm font-semibold text-gray-800 mt-1">{plan.bpThreshold} mmHg</p>
                        <p className="text-xs text-blue-600 mt-0.5">Override default Kanopi</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">SpO2 Min</p>
                        <p className="text-sm font-semibold text-gray-800 mt-1">{plan.spo2Threshold}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Suhu Max</p>
                        <p className="text-sm font-semibold text-gray-800 mt-1">{plan.tempThreshold}°C</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Nadi Max</p>
                        <p className="text-sm font-semibold text-gray-800 mt-1">{plan.pulseThreshold} bpm</p>
                      </div>
                    </div>
                  </section>

                  {/* Mobility */}
                  <section>
                    <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-xs">M</span>
                      Mobilitas & Olahraga
                    </h3>
                    <div className="bg-green-50 rounded-lg p-4">
                      <p className="text-sm text-gray-700">{plan.mobility}</p>
                    </div>
                  </section>

                  {/* Cognitive */}
                  <section>
                    <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs">K</span>
                      Kognitif
                    </h3>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <p className="text-sm text-gray-700">{plan.cognitive || 'Tidak ada program kognitif khusus'}</p>
                    </div>
                  </section>

                  {/* Medication */}
                  <section>
                    <h3 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center text-xs">O</span>
                      Manajemen Obat
                    </h3>
                    <div className="bg-yellow-50 rounded-lg p-4">
                      <p className="text-sm text-gray-700">{plan.medication}</p>
                    </div>
                  </section>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg border border-gray-100 h-64 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <p className="text-sm">Pilih pasien untuk melihat care plan</p>
                </div>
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
                  <option>2x sehari (pagi & sore)</option>
                  <option>3x sehari</option>
                  <option>1x sehari</option>
                  <option>Setiap 4 jam</option>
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
    </div>
  );
}
