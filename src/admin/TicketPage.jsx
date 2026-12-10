import { useMemo, useState } from 'react'
import { Archive, Check, ClipboardCheck, Download, Eye, Image, Inbox, Plus, RotateCw, Search, UserCheck, Users } from 'lucide-react'
import { ConfirmModal } from '../components/ui'
import { statusTone } from './adminData'

const tabs = [
  { key: 'Semua', label: 'Semua', count: 57 },
  { key: 'Menunggu', label: 'Menunggu Verifikasi', count: 14 },
  { key: 'Diproses', label: 'Diproses', count: 34 },
  { key: 'Selesai', label: 'Selesai', count: 9 },
]

function matchTab(status, tab) {
  if (tab === 'Semua') return true
  if (tab === 'Menunggu') return status.startsWith('Menunggu')
  if (tab === 'Diproses') return status.startsWith('Pengerjaan') || status.startsWith('Disposisi')
  return status.startsWith('Selesai')
}

export default function TicketPage({ title, subtitle, createLabel, initial }) {
  const [rows, setRows] = useState(initial)
  const [tab, setTab] = useState('Semua')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('')
  const [toVerify, setToVerify] = useState(null)

  const cats = useMemo(() => [...new Set(initial.map((r) => r.category))], [initial])

  const list = rows.filter(
    (r) =>
      matchTab(r.status, tab) &&
      (!cat || r.category === cat) &&
      (r.id + r.name + r.title).toLowerCase().includes(q.toLowerCase())
  )

  const verify = () => {
    setRows(rows.map((r) => (r.id === toVerify.id ? { ...r, status: 'Disposisi Terbit' } : r)))
    setToVerify(null)
  }

  const cards = [
    { label: 'Total Pengaduan', value: 57, note: 'Bulan Oktober 2024', icon: Inbox, box: 'bg-white', text: 'text-slate-900', noteC: 'text-slate-400' },
    { label: 'Perlu Verifikasi', value: 14, note: 'Membutuhkan tindakan', icon: ClipboardCheck, box: 'bg-amber-50/60 border-amber-200', text: 'text-amber-700', noteC: 'text-amber-600' },
    { label: 'Sedang Diproses', value: 34, note: '12 tim bertugas', icon: Users, box: 'bg-white', text: 'text-blue-700', noteC: 'text-blue-600' },
    { label: 'Terselesaikan', value: 118, note: '98.2% puas', icon: UserCheck, box: 'bg-white', text: 'text-emerald-700', noteC: 'text-emerald-600' },
  ]

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn-outline"><Download className="h-4 w-4" /> Ekspor Data</button>
          <button className="btn-primary"><Plus className="h-4 w-4" /> {createLabel}</button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className={`card flex items-center justify-between p-4 ${c.box}`}>
            <div>
              <div className={`text-xs ${c.text === 'text-slate-900' ? 'text-slate-500' : c.text}`}>{c.label}</div>
              <div className={`mt-1 text-3xl font-extrabold ${c.text}`}>{c.value}</div>
              <div className={`text-[11px] ${c.noteC}`}>{c.note}</div>
            </div>
            <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600"><c.icon className="h-5 w-5" /></div>
          </div>
        ))}
      </div>

      <div className="card flex flex-wrap items-center gap-3 p-3">
        <div className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                tab === t.key ? 'bg-pavo-700 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label} ({t.count})
            </button>
          ))}
        </div>
        <div className="ml-auto flex flex-1 flex-wrap items-center justify-end gap-2">
          <div className="relative min-w-52 max-w-xs flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <input className="input pl-9" placeholder="Cari nomor tiket, nama pelapor, atau topik..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <select className="input w-auto" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">Semua Kategori</option>
            {cats.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="w-10 p-4"><input type="checkbox" /></th>
              <th className="p-4">Tiket & Tanggal</th>
              <th className="p-4">Pelapor</th>
              <th className="p-4">Laporan Masalah</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((r) => (
              <tr key={r.id} className={r.status.startsWith('Menunggu') ? 'bg-amber-50/40' : ''}>
                <td className="p-4"><input type="checkbox" /></td>
                <td className="p-4">
                  <div className="font-bold text-pavo-700">#{r.id}</div>
                  <div className="text-[11px] text-slate-400">{r.date}</div>
                </td>
                <td className="p-4">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-[11px] text-slate-500">{r.area}</div>
                  <div className="text-[11px] font-medium text-emerald-700">{r.phone}</div>
                </td>
                <td className="max-w-sm p-4">
                  <div className="flex items-center gap-2 text-[10px] text-slate-500">
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-semibold">{r.category}</span>
                    {r.photos > 0 && <span className="flex items-center gap-1"><Image className="h-3 w-3" />{r.photos} Foto</span>}
                  </div>
                  <div className="mt-1 font-bold leading-snug">{r.title}</div>
                  <div className="text-xs text-slate-500">{r.desc}</div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusTone(r.status)}`}>
                    {r.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    {r.status.startsWith('Selesai') ? (
                      <button className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" title="Arsip"><Archive className="h-4 w-4" /></button>
                    ) : null}
                    <button className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" title="Lihat detail"><Eye className="h-4 w-4" /></button>
                    {r.status.startsWith('Menunggu') && (
                      <button onClick={() => setToVerify(r)} className="rounded-lg bg-orange-500 p-2 text-white hover:bg-orange-600" title="Verifikasi">
                        <Check className="h-4 w-4" />
                      </button>
                    )}
                    {(r.status.startsWith('Pengerjaan') || r.status.startsWith('Disposisi')) && (
                      <button className="rounded-lg bg-pavo-700 p-2 text-white hover:bg-pavo-800" title="Perbarui progres"><RotateCw className="h-4 w-4" /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan={6} className="p-10 text-center text-slate-500">Tidak ada data yang cocok.</td></tr>
            )}
          </tbody>
        </table>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 p-4 text-xs text-slate-500">
          <span>Menampilkan 1 – {list.length} dari 57 tiket</span>
          <div className="flex gap-1">
            {['‹', '1', '2', '3', '›'].map((p) => (
              <button key={p} className={`h-8 w-8 rounded-lg ${p === '1' ? 'bg-pavo-700 font-bold text-white' : 'hover:bg-slate-100'}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>

      <ConfirmModal
        open={!!toVerify}
        title="Verifikasi laporan ini?"
        text={toVerify ? `Tiket #${toVerify.id} akan diverifikasi dan diteruskan ke tim lapangan.` : ''}
        confirmLabel="Verifikasi"
        onCancel={() => setToVerify(null)}
        onConfirm={verify}
      />
    </div>
  )
}