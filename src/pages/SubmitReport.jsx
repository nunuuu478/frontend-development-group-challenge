import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AlertTriangle, Lightbulb, Upload } from 'lucide-react'
import { ConfirmModal, Field } from '../components/ui'

const types = [
  { id: 'aduan', title: 'Pengaduan Masalah', icon: AlertTriangle, desc: 'Jalan rusak, saluran air tersumbat, lampu mati, dsb.' },
  { id: 'aspirasi', title: 'Aspirasi & Usulan Desa', icon: Lightbulb, desc: 'Ide kegiatan atau program pembangunan.' },
]

export default function SubmitReport() {
  const nav = useNavigate()
  const [type, setType] = useState('aduan')
  const [open, setOpen] = useState(false)
  const [agree, setAgree] = useState(false)
  const [file, setFile] = useState(null)

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold">Sampaikan Aduan & Ide Warga</h1>
      <p className="mt-1 text-sm text-slate-600">Formulir ini dapat diisi semua warga. Tidak perlu bingung, petugas desa siap membantu.</p>

      <ol className="mt-6 flex gap-2 text-xs font-semibold">
        {['Apa Masalahnya?', 'Di Mana Lokasinya?', 'Foto & Kirim'].map((s, i) => (
          <li key={s} className={`flex-1 rounded-lg px-3 py-2 ${i < 2 ? 'bg-pavo-100 text-pavo-800' : 'bg-slate-100 text-slate-500'}`}>
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      <form
        onSubmit={(e) => { e.preventDefault(); setOpen(true) }}
        className="card mt-6 space-y-5 p-6"
      >
        <div>
          <h2 className="font-bold">Pilih Jenis Laporan Anda</h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {types.map(({ id, title, icon: Icon, desc }) => (
              <button
                type="button"
                key={id}
                onClick={() => setType(id)}
                className={`rounded-xl border p-4 text-left transition ${
                  type === id ? 'border-pavo-600 bg-pavo-50 ring-1 ring-pavo-600' : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Icon className="h-5 w-5 text-pavo-700" />
                <div className="mt-2 font-semibold">{title}</div>
                <div className="text-xs text-slate-500">{desc}</div>
              </button>
            ))}
          </div>
        </div>

        <Field label="Bidang / Bidang Masalah *">
          <select className="input" required>
            <option value="">Pilih bidang</option>
            <option>Jalan, Jembatan & Drainase</option>
            <option>Air Bersih & Sanitasi</option>
            <option>Penerangan</option>
            <option>Lingkungan & Kebersihan</option>
          </select>
        </Field>
        <Field label="Judul Laporan Singkat *" hint="Tuliskan inti masalah dengan singkat.">
          <input className="input" placeholder="Contoh: kerusakan jalan di Dusun Krajan" required />
        </Field>
        <Field label="Kapan Kejadian Ini Terjadi / Dikatahui? *">
          <input type="date" className="input" required />
        </Field>
        <Field label="Ceritakan Kondisi Selengkapnya *" hint="Tulis apa yang terjadi, di mana, dan dampaknya.">
          <textarea className="input min-h-28" required />
        </Field>

        <div>
          <span className="mb-1.5 block text-sm font-semibold">Lampiran Foto (Sangat Membantu Petugas)</span>
          <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 p-8 text-center hover:bg-slate-50">
            <Upload className="h-6 w-6 text-pavo-600" />
            <span className="text-sm font-semibold">Ambil Foto dari Kamera HP / Pilih Galeri</span>
            <span className="text-xs text-slate-500">Cukup 1–3 foto, maksimal 5 MB per foto</span>
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => setFile(e.target.files?.[0] || null)} />
          </label>
          {file && <p className="mt-2 text-xs text-slate-600">Terpilih: {file.name}</p>}
        </div>

        <label className="flex items-start gap-2 text-xs text-slate-600">
          <input type="checkbox" className="mt-0.5" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          Saya menyatakan bahwa keterangan di atas adalah benar dan bertanggung jawab atas laporan ini.
        </label>

        <div className="flex justify-end gap-3">
          <button type="button" className="btn-outline">Simpan Draf Laporan</button>
          <button className="btn-primary" disabled={!agree}>Kirim Laporan Sekarang</button>
        </div>
      </form>

      <ConfirmModal
        open={open}
        title="Apakah Anda yakin menyimpan pengaduan/aspirasi?"
        text="Setelah pengaduan/aspirasi tersimpan petugas akan memeriksa hasil data yang anda submit."
        confirmLabel="Simpan"
        onCancel={() => setOpen(false)}
        onConfirm={() => nav('/laporan')}
      />
    </div>
  )
}