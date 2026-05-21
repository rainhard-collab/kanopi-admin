import { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { medications } from '../data/mockData';

export default function Medications() {
  const [search, setSearch] = useState('');
  const [filterPatient, setFilterPatient] = useState('all');

  const patients = [...new Set(medications.map(m => m.patientName))];
  const filtered = medications.filter(m =>
    (filterPatient === 'all' || m.patientName === filterPatient) &&
    (m.drug.toLowerCase().includes(search.toLowerCase()) || m.patientName.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <PageHeader
        breadcrumb={['Obat-obatan', 'Daftar Obat per Klien']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn"><Plus size={14} /> Tambah Obat</button>
          </div>
        }
      />

      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-100">
          {/* Info bar */}
          <div className="px-4 py-3 bg-blue-50 border-b border-blue-100">
            <p className="text-xs text-blue-700">
              <strong>Catatan (MoM Kikin):</strong> CG tidak perlu input nama obat manual — cukup centang dari daftar yang sudah diinput Admin di sini. Daftar obat dikelola per pasien dan tersinkron ke Caregiver App.
            </p>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded border border-gray-200 px-3 py-1.5 flex-1 max-w-xs">
              <Search size={14} className="text-gray-400" />
              <input className="flex-1 bg-transparent outline-none text-sm placeholder-gray-400" placeholder="Cari obat atau pasien..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <select className="border border-gray-200 rounded px-3 py-1.5 text-sm text-gray-600 outline-none" value={filterPatient} onChange={e => setFilterPatient(e.target.value)}>
              <option value="all">Semua Pasien</option>
              {patients.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
            <span className="filter-chip">Jadwal ▾</span>
            <span className="filter-chip">Status ▾</span>
          </div>

          <table className="odoo-table">
            <thead>
              <tr>
                <th><input type="checkbox" className="rounded" /></th>
                <th>Nama Obat</th>
                <th>Pasien</th>
                <th>Dosis</th>
                <th>Jadwal</th>
                <th>Indikasi</th>
                <th>Stok</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(m => (
                <tr key={m.id}>
                  <td><input type="checkbox" className="rounded" /></td>
                  <td className="font-medium text-gray-800">{m.drug}</td>
                  <td className="text-gray-600">{m.patientName}</td>
                  <td className="text-gray-600">{m.dosage}</td>
                  <td className="text-gray-600 text-xs">{m.schedule}</td>
                  <td className="text-gray-500 text-xs">{m.indication}</td>
                  <td>
                    <span className={`badge ${m.stock <= 3 ? 'badge-red' : m.stock <= 7 ? 'badge-yellow' : 'badge-green'}`}>
                      {m.stock} {m.unit}
                    </span>
                  </td>
                  <td><Badge status={m.status} /></td>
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

          <div className="px-4 py-3 border-t border-gray-100">
            <span className="text-xs text-gray-400">Menampilkan {filtered.length} dari {medications.length} obat</span>
          </div>
        </div>
      </div>
    </div>
  );
}
