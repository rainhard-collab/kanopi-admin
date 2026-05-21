export const patients = [
  { id: 1, name: 'Budi Santoso', age: 78, gender: 'Laki-laki', diagnosis: 'Hipertensi, Post-Stroke', serviceType: 'Live-In', caregiver: 'Fitri Handayani', status: 'active', contractStart: '2025-12-01', contractEnd: '2026-05-31', center: 'Jakarta Selatan', bpjs: 'JKN-001234', religion: 'Islam', language: 'Indonesia', diet: 'Diet Rendah Garam', allergy: 'Penisilin', phone: '08111234567', emergency: 'Hendra Budi (Anak)', subscription: 'subscribe', trialStart: null },
  { id: 2, name: 'Sari Dewi Wulandari', age: 82, gender: 'Perempuan', diagnosis: 'Diabetes Tipe 2, Demensia Ringan', serviceType: 'Live-In', caregiver: 'Dewi Pratiwi', status: 'active', contractStart: '2026-01-15', contractEnd: '2026-07-14', center: 'Jakarta Timur', bpjs: 'JKN-002345', religion: 'Islam', language: 'Indonesia, Jawa', diet: 'Diet Diabetik', allergy: 'Sulfat', phone: '08122345678', emergency: 'Ratna Sari (Putri)', subscription: 'subscribe', trialStart: null },
  { id: 3, name: 'Agus Supriyono', age: 71, gender: 'Laki-laki', diagnosis: 'PPOK, Hipertensi', serviceType: 'Visit', caregiver: 'Ahmad Maulana', status: 'trial', contractStart: '2026-05-01', contractEnd: '2026-05-31', center: 'Depok', bpjs: 'JKN-003456', religion: 'Kristen', language: 'Indonesia', diet: 'Diet Rendah Kolesterol', allergy: '-', phone: '08133456789', emergency: 'Rina Agus (Istri)', subscription: 'trial', trialStart: '2026-05-01' },
  { id: 4, name: 'Ratna Kumalasari', age: 85, gender: 'Perempuan', diagnosis: 'Kanker Paru Stadium II, Osteoporosis', serviceType: 'Live-In', caregiver: 'Nurul Aini', status: 'active', contractStart: '2025-11-01', contractEnd: '2026-04-30', center: 'Tangerang', bpjs: 'JKN-004567', religion: 'Islam', language: 'Indonesia, Sunda', diet: 'Diet Tinggi Protein', allergy: 'Aspirin', phone: '08144567890', emergency: 'Denny Kumar (Anak)', subscription: 'subscribe', trialStart: null },
  { id: 5, name: 'Hendra Wijaya', age: 69, gender: 'Laki-laki', diagnosis: 'Gagal Jantung Kongestif', serviceType: 'Visit', caregiver: 'Rizki Putra', status: 'active', contractStart: '2026-03-01', contractEnd: '2026-08-31', center: 'Bekasi', bpjs: 'JKN-005678', religion: 'Buddha', language: 'Indonesia', diet: 'Diet Jantung', allergy: 'Ibuprofen', phone: '08155678901', emergency: 'Mega Wijaya (Putri)', subscription: 'subscribe', trialStart: null },
  { id: 6, name: 'Sri Mulyani Handayani', age: 77, gender: 'Perempuan', diagnosis: 'Alzheimer Stadium Awal, Hipertensi', serviceType: 'Live-In', caregiver: 'Fitri Handayani', status: 'active', contractStart: '2026-02-01', contractEnd: '2026-07-31', center: 'Jakarta Selatan', bpjs: 'JKN-006789', religion: 'Islam', language: 'Indonesia, Jawa', diet: 'Diet MIND', allergy: '-', phone: '08166789012', emergency: 'Bambang Handayani (Suami)', subscription: 'subscribe', trialStart: null },
  { id: 7, name: 'Bambang Supomo', age: 80, gender: 'Laki-laki', diagnosis: 'Post-Stroke, Parkinson', serviceType: 'Live-In', caregiver: 'Dewi Pratiwi', status: 'trial', contractStart: '2026-05-10', contractEnd: '2026-06-09', center: 'Jakarta Utara', bpjs: 'JKN-007890', religion: 'Islam', language: 'Indonesia', diet: 'Diet Lunak', allergy: 'Kodein', phone: '08177890123', emergency: 'Wati Supomo (Istri)', subscription: 'trial', trialStart: '2026-05-10' },
  { id: 8, name: 'Endang Susanti', age: 74, gender: 'Perempuan', diagnosis: 'Arthritis Reumatoid, Katarak', serviceType: 'Visit', caregiver: 'Ahmad Maulana', status: 'inactive', contractStart: '2025-08-01', contractEnd: '2026-01-31', center: 'Depok', bpjs: 'JKN-008901', religion: 'Islam', language: 'Indonesia', diet: 'Diet Anti-Inflamasi', allergy: '-', phone: '08188901234', emergency: 'Hadi Susanto (Anak)', subscription: 'expired', trialStart: null },
];

export const caregivers = [
  { id: 1, name: 'Fitri Handayani', type: 'Live-In', employeeId: 'CG-001', phone: '08210000001', patients: [1, 6], status: 'on-duty', center: 'Jakarta Selatan', rating: 4.8 },
  { id: 2, name: 'Ahmad Maulana', type: 'Visit', employeeId: 'CG-002', phone: '08210000002', patients: [3, 8], status: 'on-duty', center: 'Depok', rating: 4.6 },
  { id: 3, name: 'Dewi Pratiwi', type: 'Live-In', employeeId: 'CG-003', phone: '08210000003', patients: [2, 7], status: 'on-duty', center: 'Jakarta Timur', rating: 4.9 },
  { id: 4, name: 'Rizki Putra', type: 'Visit', employeeId: 'CG-004', phone: '08210000004', patients: [5], status: 'on-duty', center: 'Bekasi', rating: 4.5 },
  { id: 5, name: 'Nurul Aini', type: 'Live-In', employeeId: 'CG-005', phone: '08210000005', patients: [4], status: 'on-duty', center: 'Tangerang', rating: 4.7 },
];

export const medications = [
  { id: 1, patientId: 1, patientName: 'Budi Santoso', drug: 'Amlodipine 5mg', dosage: '1 tablet', schedule: 'Pagi (07:00)', indication: 'Hipertensi', status: 'active', stock: 18, unit: 'tablet' },
  { id: 2, patientId: 1, patientName: 'Budi Santoso', drug: 'Aspirin 100mg', dosage: '1 tablet', schedule: 'Pagi (07:00)', indication: 'Antiplatelet', status: 'active', stock: 22, unit: 'tablet' },
  { id: 3, patientId: 1, patientName: 'Budi Santoso', drug: 'Atorvastatin 20mg', dosage: '1 tablet', schedule: 'Malam (21:00)', indication: 'Kolesterol', status: 'active', stock: 15, unit: 'tablet' },
  { id: 4, patientId: 2, patientName: 'Sari Dewi Wulandari', drug: 'Metformin 500mg', dosage: '1 tablet', schedule: 'Pagi & Malam', indication: 'Diabetes', status: 'active', stock: 30, unit: 'tablet' },
  { id: 5, patientId: 2, patientName: 'Sari Dewi Wulandari', drug: 'Glibenclamide 5mg', dosage: '½ tablet', schedule: 'Pagi (30 mnt sebelum makan)', indication: 'Diabetes', status: 'active', stock: 20, unit: 'tablet' },
  { id: 6, patientId: 3, patientName: 'Agus Supriyono', drug: 'Salbutamol Inhaler', dosage: '2 puff', schedule: 'Bila perlu (max 4x/hari)', indication: 'PPOK', status: 'active', stock: 2, unit: 'inhaler' },
  { id: 7, patientId: 4, patientName: 'Ratna Kumalasari', drug: 'Morfin 10mg', dosage: '1 tablet', schedule: 'Setiap 8 jam', indication: 'Manajemen Nyeri Kanker', status: 'active', stock: 12, unit: 'tablet' },
  { id: 8, patientId: 5, patientName: 'Hendra Wijaya', drug: 'Furosemide 40mg', dosage: '1 tablet', schedule: 'Pagi (08:00)', indication: 'Gagal Jantung', status: 'active', stock: 25, unit: 'tablet' },
  { id: 9, patientId: 5, patientName: 'Hendra Wijaya', drug: 'Bisoprolol 2.5mg', dosage: '1 tablet', schedule: 'Pagi (08:00)', indication: 'Jantung', status: 'active', stock: 28, unit: 'tablet' },
];

export const contracts = [
  { id: 1, patientId: 1, patientName: 'Budi Santoso', type: 'Home Care Live-In', duration: '6 bulan', sessions: null, startDate: '2025-12-01', endDate: '2026-05-31', billing: 'Rp 8.500.000/bulan', status: 'active', caregiver: 'Fitri Handayani' },
  { id: 2, patientId: 2, patientName: 'Sari Dewi Wulandari', type: 'Home Care Live-In', duration: '6 bulan', sessions: null, startDate: '2026-01-15', endDate: '2026-07-14', billing: 'Rp 8.500.000/bulan', status: 'active', caregiver: 'Dewi Pratiwi' },
  { id: 3, patientId: 3, patientName: 'Agus Supriyono', type: 'Home Care Visit', duration: '1 bulan (Trial)', sessions: '20 sesi', startDate: '2026-05-01', endDate: '2026-05-31', billing: 'Trial Gratis', status: 'trial', caregiver: 'Ahmad Maulana' },
  { id: 4, patientId: 4, patientName: 'Ratna Kumalasari', type: 'Home Care Live-In', duration: '6 bulan', sessions: null, startDate: '2025-11-01', endDate: '2026-04-30', billing: 'Rp 9.000.000/bulan', status: 'expired', caregiver: 'Nurul Aini' },
  { id: 5, patientId: 5, patientName: 'Hendra Wijaya', type: 'Home Care Visit', duration: '6 bulan', sessions: '48 sesi', startDate: '2026-03-01', endDate: '2026-08-31', billing: 'Rp 3.200.000/bulan', status: 'active', caregiver: 'Rizki Putra' },
  { id: 6, patientId: 6, patientName: 'Sri Mulyani Handayani', type: 'Home Care Live-In', duration: '6 bulan', sessions: null, startDate: '2026-02-01', endDate: '2026-07-31', billing: 'Rp 8.500.000/bulan', status: 'active', caregiver: 'Fitri Handayani' },
  { id: 7, patientId: 7, patientName: 'Bambang Supomo', type: 'Home Care Live-In', duration: '1 bulan (Trial)', sessions: null, startDate: '2026-05-10', endDate: '2026-06-09', billing: 'Trial Gratis', status: 'trial', caregiver: 'Dewi Pratiwi' },
  { id: 8, patientId: 8, patientName: 'Endang Susanti', type: 'Home Care Visit', duration: '6 bulan', sessions: '48 sesi', startDate: '2025-08-01', endDate: '2026-01-31', billing: 'Rp 3.200.000/bulan', status: 'expired', caregiver: 'Ahmad Maulana' },
];

export const tickets = [
  { id: 'TKT-001', patientId: 1, patientName: 'Budi Santoso', nok: 'Hendra Budi', category: 'Keluhan CG', subject: 'Caregiver terlambat 30 menit', status: 'resolved', priority: 'medium', created: '2026-05-18 09:15', resolved: '2026-05-18 11:30', responseTime: '2j 15m', cgHistory: 2, clientAge: '5 bulan' },
  { id: 'TKT-002', patientId: 3, patientName: 'Agus Supriyono', nok: 'Rina Agus', category: 'Layanan', subject: 'Permintaan ganti caregiver', status: 'open', priority: 'high', created: '2026-05-19 14:20', resolved: null, responseTime: null, cgHistory: 1, clientAge: '20 hari' },
  { id: 'TKT-003', patientId: 2, patientName: 'Sari Dewi Wulandari', nok: 'Ratna Sari', category: 'Teknis App', subject: 'Data vital tidak muncul di NOK App', status: 'in-progress', priority: 'high', created: '2026-05-20 10:05', resolved: null, responseTime: '1j 45m', cgHistory: 1, clientAge: '4 bulan' },
  { id: 'TKT-004', patientId: 5, patientName: 'Hendra Wijaya', nok: 'Mega Wijaya', category: 'Billing', subject: 'Tagihan bulan April belum diterima', status: 'open', priority: 'medium', created: '2026-05-21 08:30', resolved: null, responseTime: null, cgHistory: 1, clientAge: '2 bulan' },
  { id: 'TKT-005', patientId: 6, patientName: 'Sri Mulyani Handayani', nok: 'Bambang Handayani', category: 'Keluhan CG', subject: 'Caregiver tidak mengikuti care plan', status: 'open', priority: 'high', created: '2026-05-21 11:00', resolved: null, responseTime: null, cgHistory: 1, clientAge: '3 bulan' },
];

export const stockItems = [
  { id: 1, patientId: 1, patientName: 'Budi Santoso', caregiver: 'Fitri Handayani', type: 'Obat', item: 'Amlodipine 5mg', qty: 18, unit: 'tablet', threshold: 7, status: 'ok', lastUpdate: '2026-05-21 07:00' },
  { id: 2, patientId: 1, patientName: 'Budi Santoso', caregiver: 'Fitri Handayani', type: 'Pampers', item: 'Pampers Dewasa L', qty: 8, unit: 'buah', threshold: 5, status: 'ok', lastUpdate: '2026-05-21 07:00' },
  { id: 3, patientId: 2, patientName: 'Sari Dewi Wulandari', caregiver: 'Dewi Pratiwi', type: 'Obat', item: 'Metformin 500mg', qty: 3, unit: 'tablet', threshold: 7, status: 'low', lastUpdate: '2026-05-21 06:30' },
  { id: 4, patientId: 2, patientName: 'Sari Dewi Wulandari', caregiver: 'Dewi Pratiwi', type: 'Pampers', item: 'Pampers Dewasa M', qty: 2, unit: 'buah', threshold: 5, status: 'critical', lastUpdate: '2026-05-21 06:30' },
  { id: 5, patientId: 3, patientName: 'Agus Supriyono', caregiver: 'Ahmad Maulana', type: 'Oksigen', item: 'Tabung Oksigen 3L', qty: 1, unit: 'tabung', threshold: 2, status: 'critical', lastUpdate: '2026-05-20 18:00' },
  { id: 6, patientId: 4, patientName: 'Ratna Kumalasari', caregiver: 'Nurul Aini', type: 'Obat', item: 'Morfin 10mg', qty: 12, unit: 'tablet', threshold: 7, status: 'ok', lastUpdate: '2026-05-21 07:15' },
  { id: 7, patientId: 5, patientName: 'Hendra Wijaya', caregiver: 'Rizki Putra', type: 'Obat', item: 'Furosemide 40mg', qty: 6, unit: 'tablet', threshold: 7, status: 'low', lastUpdate: '2026-05-21 08:00' },
  { id: 8, patientId: 6, patientName: 'Sri Mulyani Handayani', caregiver: 'Fitri Handayani', type: 'Pampers', item: 'Pampers Dewasa L', qty: 12, unit: 'buah', threshold: 5, status: 'ok', lastUpdate: '2026-05-21 07:00' },
];

export const subscriptions = [
  { id: 1, patientId: 1, patientName: 'Budi Santoso', nok: 'Hendra Budi', status: 'subscribe', trialStart: '2025-11-01', subscribeStart: '2025-12-01', nextBilling: '2026-06-01', monthly: 'Rp 8.500.000', vip: true },
  { id: 2, patientId: 2, patientName: 'Sari Dewi Wulandari', nok: 'Ratna Sari', status: 'subscribe', trialStart: '2026-01-01', subscribeStart: '2026-02-01', nextBilling: '2026-06-01', monthly: 'Rp 8.500.000', vip: false },
  { id: 3, patientId: 3, patientName: 'Agus Supriyono', nok: 'Rina Agus', status: 'trial', trialStart: '2026-05-01', subscribeStart: null, nextBilling: null, monthly: null, vip: false },
  { id: 4, patientId: 4, patientName: 'Ratna Kumalasari', nok: 'Denny Kumar', status: 'expired', trialStart: '2025-10-01', subscribeStart: '2025-11-01', nextBilling: null, monthly: 'Rp 9.000.000', vip: true },
  { id: 5, patientId: 5, patientName: 'Hendra Wijaya', nok: 'Mega Wijaya', status: 'subscribe', trialStart: '2026-02-01', subscribeStart: '2026-03-01', nextBilling: '2026-06-01', monthly: 'Rp 3.200.000', vip: false },
  { id: 6, patientId: 6, patientName: 'Sri Mulyani Handayani', nok: 'Bambang Handayani', status: 'subscribe', trialStart: '2026-01-01', subscribeStart: '2026-02-01', nextBilling: '2026-06-01', monthly: 'Rp 8.500.000', vip: true },
  { id: 7, patientId: 7, patientName: 'Bambang Supomo', nok: 'Wati Supomo', status: 'trial', trialStart: '2026-05-10', subscribeStart: null, nextBilling: null, monthly: null, vip: false },
  { id: 8, patientId: 8, patientName: 'Endang Susanti', nok: 'Hadi Susanto', status: 'terminated', trialStart: '2025-07-01', subscribeStart: '2025-08-01', nextBilling: null, monthly: 'Rp 3.200.000', vip: false },
];

export const notifications = [
  { id: 1, title: 'Stok Obat Hampir Habis', message: 'Metformin untuk Sari Dewi Wulandari tersisa 3 tablet', target: 'NOK - Ratna Sari', app: 'NOK App', time: '2026-05-21 08:00', type: 'stock', status: 'sent' },
  { id: 2, title: 'Vital Melewati Threshold', message: 'Tekanan darah Budi Santoso: 165/95 mmHg (threshold: 150/90)', target: 'NOK - Hendra Budi', app: 'NOK App', time: '2026-05-21 07:30', type: 'vital', status: 'sent' },
  { id: 3, title: 'Daily Summary Siap', message: 'Laporan harian Kamis 21 Mei 2026 sudah tersedia', target: 'Semua NOK', app: 'NOK App', time: '2026-05-21 06:00', type: 'summary', status: 'sent' },
  { id: 4, title: 'Insiden Baru', message: 'CG Dewi Pratiwi melaporkan insiden jatuh pada Bambang Supomo', target: 'NOK - Wati Supomo + Kanopi Admin', app: 'NOK App + Web', time: '2026-05-20 22:15', type: 'incident', status: 'sent' },
];

export const carePlans = [
  { id: 1, patientId: 1, patientName: 'Budi Santoso', vitalFrequency: '2x sehari (pagi & sore)', bpThreshold: '140/90', spo2Threshold: '95', tempThreshold: '37.5', pulseThreshold: '100', mobility: 'Jalan kaki 15 menit/hari dengan bantuan', cognitive: 'Latihan memori 2x/minggu', medication: 'Lihat daftar obat', lastUpdated: '2026-03-15', status: 'active' },
  { id: 2, patientId: 2, patientName: 'Sari Dewi Wulandari', vitalFrequency: '2x sehari', bpThreshold: '135/85', spo2Threshold: '95', tempThreshold: '37.5', pulseThreshold: '90', mobility: 'ROM exercise 2x sehari', cognitive: 'Stimulasi kognitif 3x/minggu', medication: 'Lihat daftar obat', lastUpdated: '2026-02-20', status: 'active' },
  { id: 3, patientId: 3, patientName: 'Agus Supriyono', vitalFrequency: '3x sehari', bpThreshold: '150/95', spo2Threshold: '92', tempThreshold: '38', pulseThreshold: '100', mobility: 'Duduk & berdiri 3x/hari', cognitive: '-', medication: 'Salbutamol PRN', lastUpdated: '2026-05-01', status: 'active' },
];

export const workspaceSessions = [
  { id: 1, patientId: 1, patientName: 'Budi Santoso', caregiver: 'Fitri Handayani', type: 'Live-In', startTime: '2026-05-21 07:00', status: 'active', vitalsDone: true, medsDone: true, mealsDone: false, lastActivity: '2026-05-21 11:30', center: 'Jakarta Selatan', alerts: 1 },
  { id: 2, patientId: 2, patientName: 'Sari Dewi Wulandari', caregiver: 'Dewi Pratiwi', type: 'Live-In', startTime: '2026-05-21 07:00', status: 'active', vitalsDone: true, medsDone: false, mealsDone: true, lastActivity: '2026-05-21 10:45', center: 'Jakarta Timur', alerts: 0 },
  { id: 3, patientId: 3, patientName: 'Agus Supriyono', caregiver: 'Ahmad Maulana', type: 'Visit', startTime: '2026-05-21 09:00', status: 'active', vitalsDone: false, medsDone: false, mealsDone: false, lastActivity: '2026-05-21 09:15', center: 'Depok', alerts: 2 },
  { id: 4, patientId: 4, patientName: 'Ratna Kumalasari', caregiver: 'Nurul Aini', type: 'Live-In', startTime: '2026-05-21 07:00', status: 'active', vitalsDone: true, medsDone: true, mealsDone: true, lastActivity: '2026-05-21 12:00', center: 'Tangerang', alerts: 0 },
  { id: 5, patientId: 5, patientName: 'Hendra Wijaya', caregiver: 'Rizki Putra', type: 'Visit', startTime: '2026-05-21 10:00', status: 'scheduled', vitalsDone: false, medsDone: false, mealsDone: false, lastActivity: null, center: 'Bekasi', alerts: 0 },
  { id: 6, patientId: 6, patientName: 'Sri Mulyani Handayani', caregiver: 'Fitri Handayani', type: 'Live-In', startTime: '2026-05-21 07:00', status: 'active', vitalsDone: true, medsDone: true, mealsDone: true, lastActivity: '2026-05-21 11:00', center: 'Jakarta Selatan', alerts: 0 },
];
