import { useState } from 'react';
import { Bell, Send, Plus, Mail, X, Paperclip } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { notifications, patients } from '../data/mockData';

const mockEmails = [
  { time: '2026-05-21 08:00', recipient: 'Hendra Budi (NOK Budi Santoso)', subject: 'Laporan Harian Budi Santoso — 21 Mei 2026', type: 'Laporan', status: 'sent' },
  { time: '2026-05-21 07:00', recipient: 'Semua NOK (8 penerima)', subject: 'Daily Summary Homecare — Kamis 21 Mei 2026', type: 'Laporan', status: 'sent' },
  { time: '2026-05-20 14:30', recipient: 'Ratna Sari (NOK Sari Dewi)', subject: 'Reminder: Stok Metformin Hampir Habis', type: 'Reminder', status: 'sent' },
  { time: '2026-05-20 09:00', recipient: 'Rina Agus (NOK Agus Supriyono)', subject: 'ALERT: Stok Oksigen Kritis — Segera Isi Ulang', type: 'Alert', status: 'failed' },
];

const emailTypeColor = { Laporan: 'badge-blue', Reminder: 'badge-yellow', Alert: 'badge-red' };

// Compose Email Modal
function ComposeEmailModal({ onClose }) {
  const [recipient, setRecipient] = useState('all_nok');
  const [patientId, setPatientId] = useState('');
  const [form, setForm] = useState({ subject: '', body: '' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800 flex items-center gap-2">
            <Mail size={16} style={{ color: '#714B67' }} /> Kirim Email
          </h2>
          <button onClick={onClose}><X size={16} className="text-gray-400 hover:text-gray-600" /></button>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Penerima</label>
            <select value={recipient} onChange={e => setRecipient(e.target.value)}
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
              <option value="all_nok">Semua NOK</option>
              <option value="nok_specific">NOK Pasien Tertentu</option>
              <option value="all_cg">Semua Caregiver</option>
              <option value="cg_specific">Caregiver Tertentu</option>
            </select>
          </div>
          {(recipient === 'nok_specific' || recipient === 'cg_specific') && (
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Pilih Pasien</label>
              <select value={patientId} onChange={e => setPatientId(e.target.value)}
                className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
                <option value="">-- Pilih Pasien --</option>
                {patients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
          )}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Subjek</label>
            <input value={form.subject} onChange={e => set('subject', e.target.value)}
              placeholder="Subjek email..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Isi Email</label>
            <textarea value={form.body} onChange={e => set('body', e.target.value)}
              rows={5} placeholder="Tulis isi email..."
              className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400 resize-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">Lampiran</label>
            <div className="flex items-center gap-2 border border-gray-200 rounded px-3 py-2 cursor-pointer hover:bg-gray-50">
              <Paperclip size={14} className="text-gray-400" />
              <span className="text-sm text-gray-400">Klik untuk pilih file...</span>
              <input type="file" className="hidden" />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="odoo-btn-outline">Batal</button>
          <button onClick={onClose} className="odoo-btn">
            <Send size={13} /> Kirim Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Notifications() {
  const [mainTab, setMainTab] = useState('Push Notifikasi');
  const [showCompose, setShowCompose] = useState(false);
  const [showEmailCompose, setShowEmailCompose] = useState(false);
  const [target, setTarget] = useState('all');

  const typeColor = { vital: 'badge-red', stock: 'badge-orange', summary: 'badge-blue', incident: 'badge-red' };
  const typeLabel = { vital: 'Vital', stock: 'Stok', summary: 'Summary', incident: 'Insiden' };

  return (
    <div>
      <PageHeader
        breadcrumb={['Notifikasi', 'Manajemen Notifikasi']}
        actions={
          <div className="flex gap-2">
            {mainTab === 'Push Notifikasi'
              ? <button className="odoo-btn" onClick={() => setShowCompose(true)}><Plus size={14} /> Kirim Notifikasi</button>
              : <button className="odoo-btn" onClick={() => setShowEmailCompose(true)}><Plus size={14} /> Kirim Email</button>
            }
          </div>
        }
      />

      {/* Tab switcher */}
      <div className="px-6 pt-4">
        <div className="flex border-b border-gray-200">
          {['Push Notifikasi', 'Email'].map(t => (
            <button key={t} onClick={() => setMainTab(t)}
              className="px-5 py-2.5 text-sm font-medium border-b-2 flex items-center gap-2"
              style={{ borderColor: mainTab === t ? '#714B67' : 'transparent', color: mainTab === t ? '#714B67' : '#666' }}>
              {t === 'Email' ? <Mail size={14} /> : <Bell size={14} />}
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* ── PUSH NOTIFIKASI TAB ── */}
        {mainTab === 'Push Notifikasi' && (
          <>
            <div className="bg-white rounded-lg border border-gray-100">
              <div className="px-4 py-3 border-b border-gray-100">
                <h3 className="font-semibold text-gray-700 text-sm">Notifikasi Terkini Terkirim</h3>
              </div>
              <table className="odoo-table">
                <thead>
                  <tr><th>Waktu</th><th>Judul</th><th>Pesan</th><th>Target</th><th>App</th><th>Tipe</th><th>Status</th></tr>
                </thead>
                <tbody>
                  {notifications.map(n => (
                    <tr key={n.id}>
                      <td className="text-gray-400 text-xs whitespace-nowrap">{n.time}</td>
                      <td className="font-medium text-gray-800">{n.title}</td>
                      <td className="text-gray-600 text-xs max-w-xs truncate">{n.message}</td>
                      <td className="text-gray-600 text-xs">{n.target}</td>
                      <td><span className="badge badge-gray text-xs">{n.app}</span></td>
                      <td><span className={`badge ${typeColor[n.type] || 'badge-gray'} text-xs`}>{typeLabel[n.type] || n.type}</span></td>
                      <td><span className="badge badge-green">Terkirim</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-white rounded-lg border border-gray-100 p-4">
              <h3 className="font-semibold text-gray-700 text-sm mb-3">Template Notifikasi Cepat</h3>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { title: 'Daily Summary', desc: 'Kirim ringkasan harian ke semua NOK', app: 'NOK App' },
                  { title: 'Stok Reminder', desc: 'Ingatkan NOK untuk isi stok yang hampir habis', app: 'NOK App' },
                  { title: 'Appointment Reminder', desc: 'Pengingat janji dokter besok', app: 'NOK App' },
                  { title: 'Broadcast Umum', desc: 'Pengumuman penting ke semua pengguna', app: 'NOK + CG App' },
                  { title: 'CG Reminder', desc: 'Pengingat tugas untuk caregiver', app: 'CG App' },
                  { title: 'Emergency Alert', desc: 'Alert darurat ke NOK dan admin', app: 'Semua' },
                ].map(t => (
                  <div key={t.title} className="border border-gray-200 rounded-lg p-3 hover:border-purple-300 cursor-pointer transition-colors" onClick={() => setShowCompose(true)}>
                    <p className="text-sm font-medium text-gray-800">{t.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{t.desc}</p>
                    <span className="badge badge-gray text-xs mt-2">{t.app}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ── EMAIL TAB (W24) ── */}
        {mainTab === 'Email' && (
          <div className="bg-white rounded-lg border border-gray-100">
            <div className="px-4 py-3 border-b border-gray-100">
              <h3 className="font-semibold text-gray-700 text-sm">Email Terkirim Terkini</h3>
            </div>
            <table className="odoo-table">
              <thead>
                <tr><th>Waktu</th><th>Penerima</th><th>Subjek</th><th>Tipe</th><th>Status</th></tr>
              </thead>
              <tbody>
                {mockEmails.map((e, i) => (
                  <tr key={i}>
                    <td className="text-gray-400 text-xs whitespace-nowrap">{e.time}</td>
                    <td className="text-gray-700 text-xs">{e.recipient}</td>
                    <td className="text-gray-800 text-sm">{e.subject}</td>
                    <td><span className={`badge ${emailTypeColor[e.type] || 'badge-gray'} text-xs`}>{e.type}</span></td>
                    <td>
                      <span className={`badge ${e.status === 'sent' ? 'badge-green' : 'badge-red'}`}>
                        {e.status === 'sent' ? 'Terkirim' : 'Gagal'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Push Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <Bell size={18} style={{ color: '#714B67' }} /> Kirim Notifikasi
            </h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Target Penerima</label>
                <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none" value={target} onChange={e => setTarget(e.target.value)}>
                  <option value="all">Semua NOK</option>
                  <option value="individual">Individu (pilih pasien)</option>
                  <option value="cg">Semua Caregiver</option>
                  <option value="all_users">Semua User (NOK + CG)</option>
                </select>
              </div>
              {target === 'individual' && (
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">Pilih Pasien</label>
                  <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none">
                    {patients.map(p => <option key={p.id}>{p.name}</option>)}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Target App</label>
                <div className="flex gap-2">
                  {['NOK App', 'Caregiver App', 'Keduanya'].map(a => (
                    <label key={a} className="flex items-center gap-1.5 cursor-pointer">
                      <input type="radio" name="app" className="accent-purple-700" defaultChecked={a === 'NOK App'} />
                      <span className="text-sm text-gray-700">{a}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Judul Notifikasi</label>
                <input className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" placeholder="Judul..." />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">Pesan</label>
                <textarea className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400 resize-none" rows={3} placeholder="Isi pesan notifikasi..." />
              </div>
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button className="odoo-btn-outline" onClick={() => setShowCompose(false)}>Batal</button>
              <button className="odoo-btn" onClick={() => setShowCompose(false)}><Send size={13} /> Kirim Sekarang</button>
            </div>
          </div>
        </div>
      )}

      {showEmailCompose && <ComposeEmailModal onClose={() => setShowEmailCompose(false)} />}
    </div>
  );
}
