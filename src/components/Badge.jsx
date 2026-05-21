const typeMap = {
  active: 'badge-green',
  trial: 'badge-blue',
  inactive: 'badge-gray',
  expired: 'badge-gray',
  terminated: 'badge-red',
  subscribe: 'badge-green',
  open: 'badge-red',
  'in-progress': 'badge-yellow',
  resolved: 'badge-green',
  closed: 'badge-gray',
  ok: 'badge-green',
  low: 'badge-yellow',
  critical: 'badge-red',
  sent: 'badge-green',
  scheduled: 'badge-blue',
  vip: 'badge-purple',
  'on-duty': 'badge-green',
  high: 'badge-red',
  medium: 'badge-yellow',
  low_priority: 'badge-blue',
};

const labelMap = {
  active: 'Aktif', trial: 'Trial', inactive: 'Tidak Aktif', expired: 'Berakhir',
  terminated: 'Dihentikan', subscribe: 'Berlangganan', open: 'Terbuka',
  'in-progress': 'Diproses', resolved: 'Selesai', closed: 'Ditutup',
  ok: 'Aman', low: 'Rendah', critical: 'Kritis', sent: 'Terkirim',
  scheduled: 'Dijadwalkan', vip: 'VIP', 'on-duty': 'Bertugas',
  high: 'Tinggi', medium: 'Sedang', low_priority: 'Rendah',
};

export default function Badge({ status, label, className = '' }) {
  const cls = typeMap[status] || 'badge-gray';
  const text = label || labelMap[status] || status;
  return <span className={`badge ${cls} ${className}`}>{text}</span>;
}
