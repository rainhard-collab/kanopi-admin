import { useState } from 'react';
import { Bell, Send, Plus } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { notifications } from '../data/mockData';

export default function Notifications() {
  const [showCompose, setShowCompose] = useState(false);
  const [target, setTarget] = useState('all');

  const typeColor = { vital: 'badge-red', stock: 'badge-orange', summary: 'badge-blue', incident: 'badge-red' };
  const typeLabel = { vital: 'Vital', stock: 'Stok', summary: 'Summary', incident: 'Insiden' };

  return (
    <div>
      <PageHeader
        breadcrumb={['Notifikasi', 'Manajemen Push Notifikasi']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm">Riwayat Notifikasi</button>
            <button className="odoo-btn" onClick={() => setShowCompose(true)}><Plus size={14} /> Kirim Notifikasi</button>
          </div>
        }
      />

      <div className="p-6 space-y-4">
        {/* Recent */}
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-700 text-sm">Notifikasi Terkini Terkirim</h3>
          </div>
          <table className="odoo-table">
            <thead>
              <tr>
                <th>Waktu</th>
                <th>Judul</th>
                <th>Pesan</th>
                <th>Target</th>
                <th>App</th>
                <th>Tipe</th>
                <th>Status</th>
              </tr>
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

        {/* Templates */}
        <div className="bg-white rounded-lg border border-gray-100 p-4">
          <h3 className="font-semibold text-gray-700 text-sm mb-3">Template Notifikasi Cepat</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { title: 'Daily Summary', desc: 'Kirim ringkasan harian ke semua NOK', target: 'Semua NOK', app: 'NOK App' },
              { title: 'Stok Reminder', desc: 'Ingatkan NOK untuk isi stok yang hampir habis', target: 'NOK terpilih', app: 'NOK App' },
              { title: 'Appointment Reminder', desc: 'Pengingat janji dokter besok', target: 'NOK terpilih', app: 'NOK App' },
              { title: 'Broadcast Umum', desc: 'Pengumuman penting ke semua pengguna', target: 'Semua User', app: 'NOK + CG App' },
              { title: 'CG Reminder', desc: 'Pengingat tugas untuk caregiver', target: 'Caregiver terpilih', app: 'CG App' },
              { title: 'Emergency Alert', desc: 'Alert darurat ke NOK dan admin', target: 'NOK + Admin', app: 'Semua' },
            ].map(t => (
              <div key={t.title} className="border border-gray-200 rounded-lg p-3 hover:border-purple-300 cursor-pointer transition-colors" onClick={() => setShowCompose(true)}>
                <p className="text-sm font-medium text-gray-800">{t.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{t.desc}</p>
                <div className="flex gap-1 mt-2">
                  <span className="badge badge-gray text-xs">{t.app}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compose Modal */}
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
                    <option>Budi Santoso</option>
                    <option>Sari Dewi Wulandari</option>
                    <option>Agus Supriyono</option>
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
              <button className="odoo-btn" onClick={() => setShowCompose(false)}>
                <Send size={13} /> Kirim Sekarang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
