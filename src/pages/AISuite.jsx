import { Bot, Send, Sparkles } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useState } from 'react';

const suggestions = [
  'Siapa pasien dengan risiko hospitalisasi tertinggi minggu ini?',
  'Rekomendasikan penyesuaian care plan untuk Budi Santoso berdasarkan tren BP 7 hari terakhir',
  'Buat summary kondisi semua pasien aktif hari ini',
  'Pasien mana yang kepatuhan obatnya paling rendah bulan ini?',
];

export default function AISuite() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Halo! Saya Carie, AI asisten Kanopi untuk koordinator. Saya bisa membantu Anda menganalisis kondisi klien, memberikan rekomendasi care plan, dan menjawab pertanyaan berbasis data real caregiver. Apa yang ingin Anda ketahui?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const send = (text) => {
    const q = text || input;
    if (!q.trim()) return;
    setMessages(m => [...m, { role: 'user', text: q }]);
    setInput('');
    setLoading(true);
    setTimeout(() => {
      let response = '';
      if (q.toLowerCase().includes('budi') || q.toLowerCase().includes('bp')) {
        response = 'Berdasarkan data 7 hari terakhir, tekanan darah Budi Santoso menunjukkan tren meningkat:\n\n• Rata-rata BP: 158/90 mmHg\n• Tertinggi: 172/98 mmHg (18 Mei, sore)\n• Threshold saat ini: 140/90 mmHg\n\n**Rekomendasi:**\n1. Konsultasikan dengan dokter untuk penyesuaian dosis Amlodipine\n2. Kurangi asupan garam — monitor diet lebih ketat\n3. Tambah frekuensi cek BP menjadi 3x sehari sementara\n4. Pertimbangkan tambah Hydrochlorothiazide jika BP tidak turun dalam 3 hari';
      } else if (q.toLowerCase().includes('risiko') || q.toLowerCase().includes('hospitalisasi')) {
        response = 'Berdasarkan analisis data klinis, 3 pasien dengan risiko hospitalisasi tertinggi:\n\n**1. Ratna Kumalasari** (Risiko Tinggi)\n• Kanker Paru Stadium II — kondisi paliatif\n• Konsumsi morfin meningkat 20% bulan ini\n• Saran: Koordinasikan dengan dokter onkologi\n\n**2. Budi Santoso** (Risiko Sedang-Tinggi)\n• BP tidak terkontrol (rata-rata 158/90)\n• Riwayat stroke — monitoring ketat diperlukan\n\n**3. Hendra Wijaya** (Risiko Sedang)\n• Gagal jantung — edema perlu dipantau\n• Kepatuhan Furosemide 94% minggu ini — baik';
      } else {
        response = 'Berdasarkan data hari ini (21 Mei 2026), ringkasan kondisi semua pasien aktif:\n\n• **Budi Santoso**: BP elevated (165/95), obat pagi ✓, perlu monitoring\n• **Sari Dewi Wulandari**: Kondisi stabil, stok Metformin kritis (3 tablet tersisa)\n• **Agus Supriyono**: Oksigen kritis (1 tabung), perlu pengisian segera\n• **Ratna Kumalasari**: Kondisi terkontrol, semua tugas selesai ✓\n• **Hendra Wijaya**: Sesi belum dimulai (jadwal pukul 10:00)\n• **Sri Mulyani Handayani**: Kondisi baik, semua tugas selesai ✓\n\nAda 2 alert yang perlu tindakan segera: stok oksigen Agus dan stok Metformin Sari Dewi.';
      }
      setMessages(m => [...m, { role: 'assistant', text: response }]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div>
      <PageHeader breadcrumb={['AI Suite', 'Carie AI — Asisten Koordinator']} />

      <div className="p-6 h-[calc(100vh-100px)] flex gap-4">
        {/* Chat */}
        <div className="flex-1 bg-white rounded-lg border border-gray-100 flex flex-col">
          <div className="px-4 py-3 border-b border-gray-100 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: '#714B67' }}>
              <Bot size={16} color="white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">Carie AI</p>
              <p className="text-xs text-green-500">● Online — Berbasis data real caregiver</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-lg rounded-xl px-4 py-3 text-sm ${m.role === 'user' ? 'text-white' : 'bg-gray-50 text-gray-800 border border-gray-100'}`}
                  style={m.role === 'user' ? { background: '#714B67' } : {}}>
                  {m.text.split('\n').map((line, j) => (
                    <p key={j} className={j > 0 ? 'mt-1' : ''}>
                      {line.startsWith('**') ? <strong>{line.replace(/\*\*/g, '')}</strong> : line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-50 rounded-xl px-4 py-3 border border-gray-100">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="px-4 py-3 border-t border-gray-100">
            <div className="flex gap-2 mb-2 flex-wrap">
              {suggestions.map((s, i) => (
                <button key={i} onClick={() => send(s)} className="filter-chip text-xs">{s.substring(0, 45)}...</button>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-purple-400"
                placeholder="Tanya tentang kondisi klien, care plan, atau analitik..."
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && send()}
              />
              <button className="odoo-btn" onClick={() => send()}>
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Right panel */}
        <div className="w-64 flex-shrink-0 space-y-3">
          <div className="bg-white rounded-lg border border-gray-100 p-4">
            <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-1.5">
              <Sparkles size={14} style={{ color: '#714B67' }} /> Kemampuan AI
            </h3>
            <ul className="space-y-2 text-xs text-gray-600">
              {[
                'Analisis tren vital per pasien',
                'Rekomendasi penyesuaian care plan',
                'Identifikasi risiko hospitalisasi',
                'Generate laporan naratif',
                'Ringkasan kondisi semua klien',
                'Analisis kepatuhan obat',
                'Baca dokumen medis (PDF)',
                'Jawab pertanyaan berbasis log CG',
              ].map(c => (
                <li key={c} className="flex items-start gap-1.5">
                  <span className="text-green-500 mt-0.5">✓</span> {c}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-purple-50 rounded-lg border border-purple-100 p-4">
            <p className="text-xs text-purple-700 font-medium">Catatan</p>
            <p className="text-xs text-purple-600 mt-1">AI menjawab berdasarkan data real dari input caregiver. Selalu konfirmasi dengan tenaga medis sebelum mengambil keputusan klinis.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
