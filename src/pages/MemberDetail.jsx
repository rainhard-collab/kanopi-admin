import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Edit, Phone, MessageCircle, Video, Star, FileText, Pill, ClipboardList, Activity } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { patients, medications, contracts, carePlans } from '../data/mockData';

const TABS = ['Profil', 'Care Plan', 'Obat-obatan', 'Kontrak & Layanan', 'Log Aktivitas', 'Dokumen'];

export default function MemberDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tab, setTab] = useState('Profil');
  const patient = patients.find(p => p.id === parseInt(id));

  if (!patient) return <div className="p-6 text-gray-500">Pasien tidak ditemukan.</div>;

  const meds = medications.filter(m => m.patientId === patient.id);
  const contract = contracts.find(c => c.patientId === patient.id);
  const carePlan = carePlans.find(c => c.patientId === patient.id);

  const logs = [
    { time: '2026-05-21 11:30', cg: 'Fitri Handayani', action: 'Input vital: BP 165/95 mmHg, SpO2 97%, Suhu 36.8°C, Nadi 82', category: 'Vital' },
    { time: '2026-05-21 09:00', cg: 'Fitri Handayani', action: 'Pemberian obat pagi: Amlodipine ✓, Aspirin ✓, Atorvastatin (malam)', category: 'Obat' },
    { time: '2026-05-21 07:30', cg: 'Fitri Handayani', action: 'Input sarapan: Bubur ayam, habis 80%. Cairan: 250ml air putih', category: 'Makan' },
    { time: '2026-05-20 17:00', cg: 'Fitri Handayani', action: 'Olahraga: Jalan kaki 15 menit, bantuan minimal', category: 'Aktivitas' },
    { time: '2026-05-20 15:00', cg: 'Fitri Handayani', action: 'Input vital sore: BP 158/88 mmHg, SpO2 96%', category: 'Vital' },
    { time: '2026-05-20 12:30', cg: 'Fitri Handayani', action: 'Mood: Baik. Alertness: Waspada. Pain: Tidak ada', category: 'Mood' },
  ];

  const catColor = { Vital: 'badge-blue', Obat: 'badge-green', Makan: 'badge-yellow', Aktivitas: 'badge-purple', Mood: 'badge-orange' };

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

          {/* Stat buttons */}
          <div className="flex gap-3 mt-4 pt-4 border-t border-gray-100">
            {[
              { label: `${meds.length} Obat Aktif`, icon: Pill, color: '#714B67' },
              { label: '1 Care Plan', icon: ClipboardList, color: '#17a2b8' },
              { label: '1 Kontrak', icon: FileText, color: '#28a745' },
              { label: '23 Log (7 hari)', icon: Activity, color: '#ffc107' },
            ].map(({ label, icon: Icon, color }) => (
              <button key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded border text-xs font-medium hover:bg-gray-50 transition-colors"
                style={{ color, borderColor: color + '40' }}>
                <Icon size={13} />
                {label}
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
                <div className="flex gap-2">
                  <button className="odoo-btn odoo-btn-sm"><Edit size={12} /> Edit Care Plan</button>
                </div>
              </div>
            )}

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

            {tab === 'Log Aktivitas' && (
              <table className="odoo-table">
                <thead><tr><th>Waktu</th><th>Caregiver</th><th>Aktivitas</th><th>Kategori</th></tr></thead>
                <tbody>
                  {logs.map((l, i) => (
                    <tr key={i}>
                      <td className="text-gray-500 whitespace-nowrap">{l.time}</td>
                      <td className="text-gray-700">{l.cg}</td>
                      <td className="text-gray-700">{l.action}</td>
                      <td><span className={`badge ${catColor[l.category] || 'badge-gray'}`}>{l.category}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tab === 'Dokumen' && (
              <div className="text-center py-8 text-gray-400">
                <FileText size={40} className="mx-auto mb-2 opacity-30" />
                <p className="text-sm">Belum ada dokumen. Upload hasil lab atau PDF medis.</p>
                <button className="odoo-btn mt-4">Upload Dokumen</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
