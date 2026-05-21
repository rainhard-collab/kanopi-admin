import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Download, Upload, Filter, Star } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { patients } from '../data/mockData';

const TABS = ['Semua', 'Aktif', 'Trial', 'Tidak Aktif'];

export default function Members() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('Semua');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const filtered = patients.filter(p => {
    const matchTab = tab === 'Semua' || (tab === 'Aktif' && p.status === 'active') || (tab === 'Trial' && p.status === 'trial') || (tab === 'Tidak Aktif' && p.status === 'inactive');
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.diagnosis.toLowerCase().includes(search.toLowerCase());
    return matchTab && matchSearch;
  });

  return (
    <div>
      <PageHeader
        breadcrumb={['Anggota', 'Daftar Anggota']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm" onClick={() => {}}>
              <Download size={14} /> Export
            </button>
            <button className="odoo-btn-outline text-sm" onClick={() => {}}>
              <Upload size={14} /> Import
            </button>
            <button className="odoo-btn" onClick={() => setShowCreate(true)}>
              <Plus size={14} /> Buat Anggota
            </button>
          </div>
        }
      />

      <div className="p-6 space-y-4">
        {/* Filter bar */}
        <div className="bg-white rounded-lg border border-gray-100">
          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            {TABS.map(t => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="px-4 py-2.5 text-sm font-medium border-b-2 transition-colors"
                style={{ borderColor: tab === t ? '#714B67' : 'transparent', color: tab === t ? '#714B67' : '#666' }}
              >
                {t}
                <span className="ml-1.5 text-xs bg-gray-100 rounded-full px-1.5 py-0.5 text-gray-500">
                  {t === 'Semua' ? patients.length : patients.filter(p =>
                    (t === 'Aktif' && p.status === 'active') || (t === 'Trial' && p.status === 'trial') || (t === 'Tidak Aktif' && p.status === 'inactive')
                  ).length}
                </span>
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-50">
            <div className="flex items-center gap-2 flex-1 bg-gray-50 rounded border border-gray-200 px-3 py-1.5">
              <Search size={14} className="text-gray-400" />
              <input
                className="flex-1 bg-transparent outline-none text-sm text-gray-700 placeholder-gray-400"
                placeholder="Cari nama, diagnosis..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <button className="odoo-btn-outline text-sm">
              <Filter size={13} /> Filter
            </button>
            <div className="flex gap-1">
              <span className="filter-chip">Tipe Layanan ▾</span>
              <span className="filter-chip">Pusat ▾</span>
            </div>
          </div>

          {/* Table */}
          <table className="odoo-table">
            <thead>
              <tr>
                <th><input type="checkbox" className="rounded" /></th>
                <th>Nama Pasien</th>
                <th>Usia</th>
                <th>Diagnosis</th>
                <th>Tipe Layanan</th>
                <th>Caregiver</th>
                <th>Pusat</th>
                <th>Status</th>
                <th>Kontrak</th>
                <th>VIP</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="cursor-pointer" onClick={() => navigate(`/members/${p.id}`)}>
                  <td onClick={e => e.stopPropagation()}><input type="checkbox" className="rounded" /></td>
                  <td>
                    <div className="font-medium text-gray-800">{p.name}</div>
                    <div className="text-xs text-gray-400">{p.gender}</div>
                  </td>
                  <td className="text-gray-600">{p.age} th</td>
                  <td className="text-gray-600 text-xs max-w-xs">{p.diagnosis}</td>
                  <td>
                    <span className={`badge ${p.serviceType === 'Live-In' ? 'badge-purple' : 'badge-blue'}`}>
                      {p.serviceType}
                    </span>
                  </td>
                  <td className="text-gray-600">{p.caregiver}</td>
                  <td className="text-gray-600">{p.center}</td>
                  <td><Badge status={p.status} /></td>
                  <td className="text-gray-500 text-xs">{p.contractEnd}</td>
                  <td>{p.subscription === 'subscribe' && p.id % 3 === 1 ? <Star size={14} className="text-yellow-500 fill-yellow-500" /> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs text-gray-400">Menampilkan {filtered.length} dari {patients.length} anggota</span>
            <div className="flex gap-1">
              {[1, 2, 3].map(n => (
                <button key={n} className={`w-7 h-7 text-xs rounded ${n === 1 ? 'text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                  style={n === 1 ? { background: '#714B67' } : {}}>{n}</button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Create Modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-xl p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Buat Anggota Baru</h2>
            <div className="grid grid-cols-2 gap-4">
              {[['Nama Lengkap', 'text'], ['Usia', 'number'], ['Jenis Kelamin', 'select'], ['Diagnosis', 'text'], ['Tipe Layanan', 'select'], ['No. BPJS', 'text'], ['Agama', 'text'], ['Bahasa', 'text']].map(([label, type]) => (
                <div key={label}>
                  <label className="block text-xs font-medium text-gray-600 mb-1">{label}</label>
                  {type === 'select' ? (
                    <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400">
                      <option>Pilih...</option>
                    </select>
                  ) : (
                    <input type={type} className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" placeholder={label} />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4">
              <label className="block text-xs font-medium text-gray-600 mb-1">Diet & Alergi</label>
              <input className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none focus:border-purple-400" placeholder="Catatan diet dan alergi" />
            </div>
            <div className="flex justify-end gap-2 mt-6">
              <button className="odoo-btn-outline" onClick={() => setShowCreate(false)}>Batal</button>
              <button className="odoo-btn" onClick={() => setShowCreate(false)}>Simpan & Buat Kontrak</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
