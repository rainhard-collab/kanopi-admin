import { FileText, Download, Printer, BarChart2 } from 'lucide-react';
import PageHeader from '../components/PageHeader';

const reportTypes = [
  { title: 'Laporan Harian per Klien', desc: 'Rekap aktivitas harian: vital, obat, makan, mood, aktivitas. Dapat diprint PDF.', icon: FileText, color: '#714B67', tag: 'PDF · Excel' },
  { title: 'Laporan Mingguan AI', desc: 'AI menghasilkan ringkasan kondisi mingguan pasien untuk dikirim ke dokter.', icon: BarChart2, color: '#17a2b8', tag: 'PDF · Share' },
  { title: 'Laporan Bulanan AI', desc: 'Laporan kondisi bulanan dengan tren vital, kepatuhan obat, dan rekomendasi.', icon: BarChart2, color: '#28a745', tag: 'PDF · Share' },
  { title: 'Laporan Darurat (Emergency)', desc: 'Generate laporan insiden dan kondisi darurat dengan detail lengkap.', icon: FileText, color: '#dc3545', tag: 'PDF' },
  { title: 'Laporan Operasional', desc: 'Data operasional: jumlah sesi, caregiver aktif, KPI layanan per periode.', icon: BarChart2, color: '#ffc107', tag: 'Excel' },
  { title: 'Progress Note Klien', desc: 'Catatan progress kondisi klinis oleh koordinator atau nurse.', icon: FileText, color: '#6f42c1', tag: 'PDF' },
];

export default function Reports() {
  return (
    <div>
      <PageHeader
        breadcrumb={['Laporan', 'Generate Laporan']}
        actions={
          <div className="flex gap-2">
            <button className="odoo-btn-outline text-sm"><Download size={13} /> Export Semua</button>
          </div>
        }
      />

      <div className="p-6 space-y-6">
        {/* Quick generate */}
        <div className="bg-white rounded-lg border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Generate Laporan Cepat</h3>
          <div className="grid grid-cols-3 gap-4">
            {reportTypes.map(r => (
              <div key={r.title} className="border border-gray-200 rounded-lg p-4 hover:border-purple-300 hover:shadow-sm cursor-pointer transition-all">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: r.color + '18' }}>
                    <r.icon size={18} style={{ color: r.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800">{r.title}</p>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">{r.desc}</p>
                    <div className="flex items-center justify-between mt-3">
                      <span className="badge badge-gray text-xs">{r.tag}</span>
                      <button className="odoo-btn odoo-btn-sm text-xs flex items-center gap-1">
                        <Download size={10} /> Generate
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Filter & custom */}
        <div className="bg-white rounded-lg border border-gray-100 p-5">
          <h3 className="font-semibold text-gray-700 mb-4">Laporan Custom</h3>
          <div className="grid grid-cols-4 gap-4 mb-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tipe Laporan</label>
              <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none">
                <option>Harian</option>
                <option>Mingguan</option>
                <option>Bulanan</option>
                <option>Custom Rentang</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Pasien</label>
              <select className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none">
                <option>Semua Pasien</option>
                <option>Budi Santoso</option>
                <option>Sari Dewi Wulandari</option>
                <option>Agus Supriyono</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tanggal Mulai</label>
              <input type="date" className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none" />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1">Tanggal Akhir</label>
              <input type="date" className="w-full border border-gray-200 rounded px-3 py-2 text-sm outline-none" />
            </div>
          </div>
          <div className="flex gap-2">
            <button className="odoo-btn"><Download size={14} /> Generate PDF</button>
            <button className="odoo-btn-outline"><Download size={14} /> Generate Excel</button>
            <button className="odoo-btn-outline"><Printer size={14} /> Print</button>
          </div>
        </div>

        {/* Recent reports */}
        <div className="bg-white rounded-lg border border-gray-100">
          <div className="px-4 py-3 border-b border-gray-100">
            <h3 className="font-semibold text-gray-700 text-sm">Laporan Terbaru</h3>
          </div>
          <table className="odoo-table">
            <thead><tr><th>Nama Laporan</th><th>Tipe</th><th>Pasien</th><th>Periode</th><th>Dibuat</th><th>Format</th><th>Aksi</th></tr></thead>
            <tbody>
              {[
                { name: 'Laporan Harian - Budi Santoso', type: 'Harian', patient: 'Budi Santoso', period: '21 Mei 2026', created: '2026-05-21 06:00', format: 'PDF' },
                { name: 'Weekly AI Report - Sari Dewi', type: 'Mingguan AI', patient: 'Sari Dewi Wulandari', period: '11-17 Mei 2026', created: '2026-05-18 07:00', format: 'PDF' },
                { name: 'Laporan Bulanan - Semua Klien', type: 'Bulanan', patient: 'Semua', period: 'April 2026', created: '2026-05-01 08:00', format: 'Excel' },
                { name: 'Emergency Report - Bambang Supomo', type: 'Darurat', patient: 'Bambang Supomo', period: '20 Mei 2026', created: '2026-05-20 22:20', format: 'PDF' },
              ].map((r, i) => (
                <tr key={i}>
                  <td className="font-medium text-gray-800">{r.name}</td>
                  <td><span className="badge badge-purple">{r.type}</span></td>
                  <td className="text-gray-600">{r.patient}</td>
                  <td className="text-gray-500 text-xs">{r.period}</td>
                  <td className="text-gray-400 text-xs">{r.created}</td>
                  <td><span className="badge badge-gray">{r.format}</span></td>
                  <td>
                    <button className="text-xs px-2 py-1 rounded border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center gap-1">
                      <Download size={11} /> Unduh
                    </button>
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
