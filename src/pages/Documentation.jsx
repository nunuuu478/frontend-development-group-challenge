import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Placeholder } from '../components/ui'

export default function Documentation() {
  const { id } = useParams()
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link to={`/laporan/${id}`} className="flex items-center gap-1 text-sm text-pavo-700">
        <ArrowLeft className="h-4 w-4" /> Kembali ke Detail Laporan
      </Link>
      <p className="eyebrow mt-6">Dokumentasi hasil penanganan resmi</p>
      <h1 className="mt-1 text-2xl font-bold">
        Perbaikan 4 Titik Lampu Penerangan Jalan Gang Masjid Al-Hidayah
      </h1>

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-bold">Bukti Dokumentasi Visual: Perbandingan Sebelum vs Sesudah</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <figure className="card overflow-hidden">
            <img src="/img/jalan-malam.png" alt="Kondisi awal" className="h-56 w-full object-cover" />
            <figcaption className="p-3 text-xs text-slate-600">Kondisi Awal Laporan</figcaption>
          </figure>
          <figure className="card overflow-hidden">
            {/* Ganti dengan foto sesudah, misalnya <img src="/img/jalan-sesudah.png" ... /> */}
            <Placeholder className="h-56" label="Foto sesudah perbaikan" />
            <figcaption className="p-3 text-xs text-slate-600">Sesudah Tuntas Perbaikan</figcaption>
          </figure>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="mb-3 text-sm font-bold">Galeri Rangkaian Eksekusi Lapangan</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <Placeholder key={n} className="h-36 rounded-lg" label={`Dokumentasi ${n}`} />
          ))}
        </div>
      </section>
    </div>
  )
}