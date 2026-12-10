import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { reports } from '../data/mock'
import { Placeholder, StatusBadge } from '../components/ui'

const tabs = ['Semua', 'Sedang Dikerjakan', 'Selesai']

export default function Reports() {
  const [tab, setTab] = useState('Semua')
  const [q, setQ] = useState('')

  const list = useMemo(
    () =>
      reports.filter(
        (r) =>
          (tab === 'Semua' || r.status === tab) &&
          (r.title + r.code).toLowerCase().includes(q.toLowerCase())
      ),
    [tab, q]
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Pantau Laporan Warga</h1>
          <p className="mt-1 text-sm text-slate-600">Pantau status penanganan aspirasi dan fasilitas desa secara transparan.</p>
        </div>
        <div className="flex gap-6 text-center">
          <div><div className="text-2xl font-extrabold">342</div><div className="text-[11px] text-slate-500">Total laporan</div></div>
          <div><div className="text-2xl font-extrabold text-amber-600">18</div><div className="text-[11px] text-slate-500">Diproses</div></div>
          <div><div className="text-2xl font-extrabold text-emerald-600">312</div><div className="text-[11px] text-slate-500">Selesai</div></div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-60 flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            className="input pl-9"
            placeholder="Masukkan kata kunci atau nomor tiket..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <button className="btn-primary">Cari Laporan</button>
      </div>

      <div className="mt-4 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
              tab === t ? 'bg-pavo-700 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {list.map((r) => (
          <article key={r.id} className="card overflow-hidden">
            {r.img ? (
              <img src={r.img} alt={r.title} className="h-36 w-full object-cover" />
            ) : (
              <Placeholder className="h-36" label="Belum ada foto" />
            )}
            <div className="space-y-2 p-4">
              <div className="flex items-center justify-between">
                <StatusBadge status={r.status} />
                <span className="text-[11px] text-slate-500">{r.date}</span>
              </div>
              <div className="text-[11px] text-slate-400">{r.code} · {r.category}</div>
              <h3 className="font-bold leading-snug">{r.title}</h3>
              <div className="text-xs text-slate-500">{r.location}</div>
              <Link to={`/laporan/${r.id}`} className="btn-primary w-full !py-2 text-xs">Lihat Detail Laporan</Link>
            </div>
          </article>
        ))}
        {list.length === 0 && (
          <p className="col-span-full py-10 text-center text-sm text-slate-500">Tidak ada laporan ditemukan.</p>
        )}
      </div>
    </div>
  )
}