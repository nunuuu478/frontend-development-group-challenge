import { Bell, Calendar, CheckCircle2, Info, Inbox, MapPin, Timer, Users } from 'lucide-react'
import { categories, kpis, trend } from './adminData'

const icons = { inbox: Inbox, bell: Bell, users: Users, check: CheckCircle2, timer: Timer }
const toneText = { slate: 'text-slate-900', amber: 'text-amber-700', blue: 'text-blue-700', green: 'text-slate-900' }
const toneLabel = { slate: 'text-slate-500', amber: 'text-amber-700', blue: 'text-blue-700', green: 'text-slate-500' }
const toneIcon = {
  slate: 'bg-slate-100 text-slate-600', amber: 'bg-amber-100 text-amber-700',
  blue: 'bg-blue-100 text-blue-700', green: 'bg-emerald-100 text-emerald-700',
}
const chip = {
  green: 'bg-emerald-100 text-emerald-700', amber: 'bg-amber-100 text-amber-800', blue: 'bg-blue-100 text-blue-700',
}

function Donut() {
  let offset = 25 // mulai dari jam 12
  return (
    <div className="relative h-40 w-40 shrink-0">
      <svg viewBox="0 0 36 36" className="h-full w-full">
        <circle cx="18" cy="18" r="15.915" fill="none" stroke="#f1f5f9" strokeWidth="5" />
        {categories.map((c) => {
          const el = (
            <circle
              key={c.name} cx="18" cy="18" r="15.915" fill="none" stroke={c.color} strokeWidth="5"
              strokeDasharray={`${c.pct} ${100 - c.pct}`} strokeDashoffset={offset}
            />
          )
          offset -= c.pct
          return el
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-2xl font-extrabold">42%</div>
        <div className="text-[9px] font-semibold text-slate-500">INFRASTRUKTUR</div>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const max = 320
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold md:text-3xl">Pusat Komando & Ringkasan Pelayanan Warga</h1>
        <p className="mt-1 text-sm text-slate-600">
          Pantau kinerja penanganan aspirasi, verifikasi pengaduan masuk, dan SLA tindak lanjut aparatur desa secara realtime.
        </p>
        <button className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-100 px-3 py-2 text-sm font-semibold">
          <Calendar className="h-4 w-4" /> 30 Hari Terakhir (Oktober 2024)
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {kpis.map((k) => {
          const Icon = icons[k.icon]
          return (
            <div key={k.label} className="card p-4">
              <div className="flex items-start justify-between">
                <div className={`text-[11px] font-bold uppercase tracking-wide ${toneLabel[k.tone]}`}>{k.label}</div>
                <div className={`rounded-lg p-1.5 ${toneIcon[k.tone]}`}><Icon className="h-4 w-4" /></div>
              </div>
              <div className={`mt-3 text-3xl font-extrabold ${toneText[k.tone]}`}>
                {k.value} <span className="text-sm font-medium text-slate-500">{k.unit}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]">
                <span className={`rounded-full px-2 py-0.5 font-bold ${chip[k.chipTone]}`}>{k.chip}</span>
                <span className="text-slate-500">{k.note}</span>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <section className="card p-5 lg:col-span-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-bold">Tren Masuk & Penyelesaian Laporan</h2>
              <p className="text-xs text-slate-500">Periode semester berjalan (Mei – Oktober 2024)</p>
            </div>
            <div className="flex gap-3 text-[11px] font-semibold">
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-pavo-800" /> Laporan Diterima</span>
              <span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-sm bg-orange-400" /> Laporan Selesai</span>
            </div>
          </div>
          <div className="mt-6 flex h-56 items-end justify-between gap-3 border-b border-slate-200 px-2">
            {trend.map((t) => (
              <div key={t.m} className="flex h-full flex-1 items-end justify-center gap-1.5">
                <div className="w-3 rounded-t bg-pavo-800 sm:w-4" style={{ height: `${(t.in / max) * 100}%` }} title={`Diterima ${t.in}`} />
                <div className="w-3 rounded-t bg-orange-400 sm:w-4" style={{ height: `${(t.done / max) * 100}%` }} title={`Selesai ${t.done}`} />
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between px-2 text-[11px] font-semibold text-slate-600">
            {trend.map((t) => <span key={t.m} className="flex-1 text-center">{t.m} ({t.in})</span>)}
          </div>
          <div className="mt-4 flex gap-3 rounded-lg bg-indigo-50 p-3 text-xs text-slate-700">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-pavo-700" />
            <p><b className="text-pavo-700">Puncak laporan terjadi pada Oktober</b> seiring tingginya curah hujan di Sukamaju, didominasi oleh perbaikan drainase, talang irigasi, dan jalan berlubang.</p>
          </div>
        </section>

        <section className="card p-5 lg:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="font-bold">Distribusi Kategori</h2>
              <p className="text-xs text-slate-500">Berdasarkan klasifikasi aduan masyarakat</p>
            </div>
            <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold text-indigo-700">1.428 Total</span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Donut />
            <ul className="min-w-40 flex-1 space-y-3 text-xs">
              {categories.map((c) => (
                <li key={c.name} className="flex items-start justify-between gap-2">
                  <span className="flex items-start gap-2">
                    <i className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: c.color }} />
                    {c.name}
                  </span>
                  <span className="text-right font-bold">{c.pct}%<br /><span className="font-medium text-slate-500">({c.n})</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-5 flex items-center gap-3 rounded-lg bg-indigo-50 p-3 text-xs">
            <MapPin className="h-4 w-4 shrink-0 text-orange-600" />
            <div className="flex-1">
              <div className="font-bold">Wilayah Teraktif: Dusun Krajan RW 02</div>
              <div className="text-slate-600">45 laporan aktif dalam penanganan tim</div>
            </div>
            <a href="#" className="font-bold text-pavo-700 underline">Cek Peta</a>
          </div>
        </section>
      </div>
    </div>
  )
}