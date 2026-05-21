import { useState } from 'react';
import { Plus, Download } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { contracts } from '../data/mockData';

const TABS = ['Semua', 'Aktif', 'Trial', 'Berakhir'];

export default function Contracts() {
  const [tab, setTab] = useState('Semua');

  const filtered = contracts.filter(c =>
    tab === 'Semua' || (tab === 'Aktif' && c.status === 'active') || (tab === 'Trial' && c.status === 'trial') || (tab === 'Berakhir' && c.status === 'expired')
  );

  return (
    <div>
      <PageHeader
        breadcrumb={['Kontrak Layanan', 'Daftar Kontrak']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm"><Download size={13} /> Export</button>
            <button className="odoo-btn"><Plus size={14} /> Buat Kontrak Baru</button>
          </div>
        }
      />

      <div className="p-6">
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="flex border-b border-gray-100">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="px-4 py-2.5 text-sm font-medium border-b-2"
                style={{ borderColor: tab === t ? '#714B67' : 'transparent', color: tab === t ? '#714B67' : '#666' }}>
                {t}
                <span className="ml-1.5 text-xs bg-gray-100 rounded-full px-1.5 py-0.5 text-gray-500">
                  {t === 'Semua' ? contracts.length : contracts.filter(c =>
                    (t === 'Aktif' && c.status === 'active') || (t === 'Trial' && c.status === 'trial') || (t === 'Berakhir' && c.status === 'expired')
                  ).length}
                </span>
              </button>
            ))}
          </div>

          <table className="odoo-table">
            <thead>
              <tr>
                <th>Pasien</th>
                <th>Tipe Layanan</th>
                <th>Caregiver</th>
                <th>Durasi</th>
                <th>Mulai</th>
                <th>Berakhir</th>
                <th>Billing</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(c => (
                <tr key={c.id} className="cursor-pointer">
                  <td className="font-medium text-gray-800">{c.patientName}</td>
                  <td><span className={`badge ${c.type.includes('Live-In') ? 'badge-purple' : 'badge-blue'}`}>{c.type}</span></td>
                  <td className="text-gray-600">{c.caregiver}</td>
                  <td className="text-gray-600">{c.duration}</td>
                  <td className="text-gray-600">{c.startDate}</td>
                  <td className={`${c.status === 'expired' ? 'text-red-500 font-medium' : 'text-gray-600'}`}>{c.endDate}</td>
                  <td className="text-gray-700 font-medium">{c.billing}</td>
                  <td><Badge status={c.status} /></td>
                  <td>
                    <div className="flex gap-1">
                      <button className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">Lihat</button>
                      {c.status !== 'expired' && <button className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50">Perpanjang</button>}
                      {c.status === 'expired' && <button className="text-xs px-2 py-1 rounded border text-green-600 border-green-200 hover:bg-green-50">Perbarui</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
