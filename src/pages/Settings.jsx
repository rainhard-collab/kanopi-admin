import { Settings, Users, Shield, Bell, Globe } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';

const adminUsers = [
  { name: 'Admin Kanopi', email: 'admin@kanopi.id', role: 'Super Admin', center: 'Semua', status: 'active' },
  { name: 'Koordinator Jakarta', email: 'koor.jkt@kanopi.id', role: 'Koordinator', center: 'Jakarta Selatan', status: 'active' },
  { name: 'Nurse Supervisor 1', email: 'nurse1@kanopi.id', role: 'Nurse Supervisor', center: 'Jakarta Selatan', status: 'active' },
  { name: 'CS Kanopi', email: 'cs@kanopi.id', role: 'Customer Support', center: 'Semua', status: 'active' },
];

export default function SettingsPage() {
  return (
    <div>
      <PageHeader breadcrumb={['Pengaturan', 'Admin & User Management']} />

      <div className="p-6 space-y-4">
        {/* User Management */}
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2"><Users size={15} /> Manajemen User</h3>
            <button className="odoo-btn odoo-btn-sm">+ Tambah User</button>
          </div>
          <table className="odoo-table">
            <thead><tr><th>Nama</th><th>Email</th><th>Role</th><th>Area/Pusat</th><th>Status</th><th>Aksi</th></tr></thead>
            <tbody>
              {adminUsers.map(u => (
                <tr key={u.email}>
                  <td className="font-medium text-gray-800">{u.name}</td>
                  <td className="text-gray-600">{u.email}</td>
                  <td><span className="badge badge-purple">{u.role}</span></td>
                  <td className="text-gray-500">{u.center}</td>
                  <td><Badge status={u.status} /></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">Edit</button>
                      <button className="text-xs px-2 py-1 rounded border border-red-100 text-red-500 hover:bg-red-50">Nonaktif</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Global config */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white rounded-lg border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2 mb-4"><Bell size={15} /> Konfigurasi Notifikasi Global</h3>
            <div className="space-y-3">
              {['Vital melewati threshold', 'Stok obat rendah (< 7 hari)', 'Stok oksigen rendah (< 2 tabung)', 'Insiden dilaporkan', 'Daily summary siap', 'Trial hampir berakhir (< 3 hari)'].map(item => (
                <label key={item} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item}</span>
                  <input type="checkbox" defaultChecked className="w-4 h-4 accent-purple-700" />
                </label>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2 mb-4"><Shield size={15} /> Default Threshold Vital Kanopi</h3>
            <p className="text-xs text-gray-500 mb-3">Threshold default ini dapat di-override per pasien di Care Plan.</p>
            <div className="space-y-3">
              {[['BP Sistol Max', '150', 'mmHg'], ['BP Diastol Max', '90', 'mmHg'], ['SpO2 Min', '95', '%'], ['Suhu Max', '37.5', '°C'], ['Nadi Max', '100', 'bpm']].map(([label, val, unit]) => (
                <div key={label} className="flex items-center gap-3">
                  <label className="flex-1 text-sm text-gray-700">{label}</label>
                  <input defaultValue={val} className="w-20 border border-gray-200 rounded px-2 py-1 text-sm text-center outline-none" />
                  <span className="text-xs text-gray-400 w-10">{unit}</span>
                </div>
              ))}
            </div>
            <button className="odoo-btn odoo-btn-sm mt-4">Simpan Threshold</button>
          </div>

          <div className="bg-white rounded-lg border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2 mb-4"><Globe size={15} /> Konfigurasi Aplikasi</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Bahasa Default</label>
                <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none">
                  <option>Indonesia</option>
                  <option>English</option>
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Durasi Trial (hari)</label>
                <input defaultValue="30" type="number" className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Harga Subscribe / Pasien / Bulan</label>
                <input defaultValue="200000" type="number" className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none" />
              </div>
            </div>
            <button className="odoo-btn odoo-btn-sm mt-4">Simpan</button>
          </div>

          <div className="bg-white rounded-lg border border-gray-100 p-5">
            <h3 className="font-semibold text-gray-700 text-sm flex items-center gap-2 mb-4"><Settings size={15} /> Audit Log</h3>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {[
                { time: '2026-05-21 11:30', user: 'Admin Kanopi', action: 'Update care plan Budi Santoso — BP threshold: 150/90 → 140/90' },
                { time: '2026-05-21 09:15', user: 'Koordinator Jakarta', action: 'Activate subscription Bambang Supomo' },
                { time: '2026-05-20 14:00', user: 'CS Kanopi', action: 'Resolve ticket TKT-001 — Keluhan caregiver terlambat' },
                { time: '2026-05-20 08:30', user: 'Admin Kanopi', action: 'Tambah obat Metformin 500mg untuk Sari Dewi Wulandari' },
              ].map((l, i) => (
                <div key={i} className="text-xs border-b border-gray-50 pb-2">
                  <span className="text-gray-400">{l.time}</span>
                  <span className="mx-2 font-medium text-purple-700">{l.user}</span>
                  <span className="text-gray-600">{l.action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
