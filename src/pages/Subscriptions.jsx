import { useState } from 'react';
import { CreditCard, Star } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Badge from '../components/Badge';
import { subscriptions } from '../data/mockData';

const statusBadge = {
  subscribe: 'badge-green', trial: 'badge-blue', expired: 'badge-gray', terminated: 'badge-red'
};
const statusLabel = {
  subscribe: 'Berlangganan', trial: 'Trial', expired: 'Berakhir', terminated: 'Dihentikan'
};

export default function Subscriptions() {
  const [tab, setTab] = useState('Semua');
  const [showConfirm, setShowConfirm] = useState(null);

  const tabs = ['Semua', 'Berlangganan', 'Trial', 'Berakhir'];

  const filtered = subscriptions.filter(s =>
    tab === 'Semua' || (tab === 'Berlangganan' && s.status === 'subscribe') || (tab === 'Trial' && s.status === 'trial') || (tab === 'Berakhir' && (s.status === 'expired' || s.status === 'terminated'))
  );

  const stats = {
    subscribe: subscriptions.filter(s => s.status === 'subscribe').length,
    trial: subscriptions.filter(s => s.status === 'trial').length,
    expired: subscriptions.filter(s => s.status === 'expired' || s.status === 'terminated').length,
    mrr: subscriptions.filter(s => s.status === 'subscribe').reduce((a, s) => {
      const val = s.monthly ? parseInt(s.monthly.replace(/[^0-9]/g, '')) : 0;
      return a + val;
    }, 0),
  };

  const trialEndingSoon = subscriptions.filter(s => s.status === 'trial');

  return (
    <div>
      <PageHeader breadcrumb={['Langganan', 'Trial & Subscription Dashboard']} />

      <div className="p-6 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
            <p className="text-xs text-gray-500 uppercase font-medium">Berlangganan Aktif</p>
            <p className="text-2xl font-bold text-green-600 mt-1">{stats.subscribe}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
            <p className="text-xs text-gray-500 uppercase font-medium">Trial Berjalan</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{stats.trial}</p>
            <p className="text-xs text-blue-500 mt-0.5">Perlu konversi ke subscribe</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
            <p className="text-xs text-gray-500 uppercase font-medium">Berakhir / Dihentikan</p>
            <p className="text-2xl font-bold text-gray-500 mt-1">{stats.expired}</p>
          </div>
          <div className="bg-white rounded-lg border border-gray-100 p-4 stat-card">
            <p className="text-xs text-gray-500 uppercase font-medium">MRR Estimasi</p>
            <p className="text-xl font-bold mt-1" style={{ color: '#714B67' }}>Rp {(stats.mrr / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-gray-400 mt-0.5">Per bulan</p>
          </div>
        </div>

        {/* Trial ending soon */}
        {trialEndingSoon.length > 0 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm font-semibold text-blue-700 mb-2">Trial Berjalan — Perlu Follow-up Konversi</p>
            <div className="flex gap-3">
              {trialEndingSoon.map(s => (
                <div key={s.id} className="bg-white rounded-lg border border-blue-100 px-4 py-3">
                  <p className="text-sm font-medium text-gray-800">{s.patientName}</p>
                  <p className="text-xs text-gray-500">Trial mulai: {s.trialStart}</p>
                  <p className="text-xs text-blue-600 mt-1">NOK: {s.nok}</p>
                  <button className="odoo-btn odoo-btn-sm mt-2 text-xs">Hubungi untuk Subscribe</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="flex border-b border-gray-100">
            {tabs.map(t => (
              <button key={t} onClick={() => setTab(t)}
                className="px-4 py-2.5 text-sm font-medium border-b-2"
                style={{ borderColor: tab === t ? '#714B67' : 'transparent', color: tab === t ? '#714B67' : '#666' }}>
                {t}
              </button>
            ))}
          </div>

          <table className="odoo-table">
            <thead>
              <tr>
                <th>Pasien</th>
                <th>NOK</th>
                <th>Status</th>
                <th>VIP</th>
                <th>Trial Mulai</th>
                <th>Subscribe Mulai</th>
                <th>Billing Berikutnya</th>
                <th>Nominal</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(s => (
                <tr key={s.id}>
                  <td className="font-medium text-gray-800">{s.patientName}</td>
                  <td className="text-gray-600">{s.nok}</td>
                  <td><span className={`badge ${statusBadge[s.status]}`}>{statusLabel[s.status]}</span></td>
                  <td>{s.vip ? <Star size={14} className="text-yellow-500 fill-yellow-500" /> : <span className="text-gray-300">—</span>}</td>
                  <td className="text-gray-500 text-xs">{s.trialStart || '—'}</td>
                  <td className="text-gray-500 text-xs">{s.subscribeStart || '—'}</td>
                  <td className={`text-xs font-medium ${s.nextBilling ? 'text-gray-700' : 'text-gray-300'}`}>{s.nextBilling || '—'}</td>
                  <td className="text-gray-700 font-medium text-sm">{s.monthly || '—'}</td>
                  <td>
                    <div className="flex gap-1">
                      {s.status === 'trial' && <button className="odoo-btn odoo-btn-sm odoo-btn-success text-xs" onClick={() => setShowConfirm(s.id)}>Aktifkan Subscribe</button>}
                      {s.status === 'subscribe' && <button className="odoo-btn odoo-btn-sm odoo-btn-danger text-xs">Hentikan</button>}
                      {s.status === 'expired' && <button className="odoo-btn odoo-btn-sm text-xs">Perbarui</button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Confirm modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-2">Aktifkan Langganan?</h2>
            <p className="text-sm text-gray-600 mb-4">
              Pasien akan diaktifkan ke paket berlangganan penuh per <strong>Rp 200.000/bulan/pasien</strong>. Layanan tidak akan terganggu.
            </p>
            <div className="flex gap-2">
              <button className="odoo-btn-outline flex-1" onClick={() => setShowConfirm(null)}>Batal</button>
              <button className="odoo-btn flex-1 odoo-btn-success" onClick={() => setShowConfirm(null)}>Konfirmasi Aktifkan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
