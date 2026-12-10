import { useState } from 'react'
import { Check, Eye, Plus, RotateCw, Search, Archive } from 'lucide-react'
import { statusTone, users } from './adminData'

const tabs = [
  { key: 'Semua', label: 'Semua (1.240)' },
  { key: 'Menunggu', label: 'Menunggu Verifikasi (18)' },
  { key: 'Aktif', label: 'Aktif (1.196)' },
  { key: 'Nonaktif', label: 'Nonaktif (26)' },
]

export default function Users() {
  const [rows, setRows] = useState(users)
  const [tab, setTab] = useState('Semua')
  const [q, setQ] = useState('')

  const list = rows.filter((r) => {
    const t =
      tab === 'Semua' ||
      (tab === 'Menunggu' && r.status.startsWith('Menunggu')) ||
      (tab === 'Nonaktif' && r.status.startsWith('Nonaktif')) ||
      (tab === 'Aktif' && !r.status.startsWith('Menunggu') && !r.status.startsWith('Nonaktif'))
    return t && (r.nik + r.name + r.phone).toLowerCase().includes(q.toLowerCase())
  })

  const approve = (nik) =>
    setRows(rows.map((r) => (r.nik === nik ? { ...r, status: 'Terverifikasi (100%)' } : r)))

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Manajemen Pengguna</h1>
          <p className="mt-1 text-sm text-slate-600">Kelola data akun warga desa, peranan sistem, verifikasi NIK KTP, serta status hak akses pengguna.</p>
        </div>
        <button className="btn-primary"><Plus className="h-4 w-4" /> Tambah Pengguna</button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                tab === t.key ? 'bg-pavo-900 text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="relative ml-auto min-w-52 max-w-xs flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input className="input pl-9" placeholder="Cari nama warga, NIK, atau nomor..." value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="w-10 p-4"><input type="checkbox" /></th>
              <th className="p-4">NIK & Tanggal Daftar</th>
              <th className="p-4">Pengguna / Warga</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((r) => (
              <tr key={r.nik}>
                <td className="p-4"><input type="checkbox" /></td>
                <td className="p-4">
                  <div className="font-bold text-pavo-700">#{r.nik}</div>
                  <div className="text-[11px] text-slate-400">{r.date}</div>
                </td>
                <td className="p-4">
                  <div className="font-semibold">{r.name}</div>
                  <div className="text-[11px] text-slate-500">{r.area}</div>
                  <div className="text-[11px] font-medium text-emerald-700">{r.phone}</div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusTone(r.status)}`}>
                    {r.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    <button className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" title="Lihat detail"><Eye className="h-4 w-4" /></button>
                    {r.status.startsWith('Menunggu') ? (
                      <button onClick={() => approve(r.nik)} className="rounded-lg bg-orange-500 p-2 text-white hover:bg-orange-600" title="Verifikasi NIK"><Check className="h-4 w-4" /></button>
                    ) : r.status.startsWith('Selesai') ? (
                      <button className="rounded-lg border border-slate-200 p-2 text-slate-600" title="Arsip"><Archive className="h-4 w-4" /></button>
                    ) : (
                      <button className="rounded-lg bg-pavo-800 p-2 text-white" title="Perbarui"><RotateCw className="h-4 w-4" /></button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan={5} className="p-10 text-center text-slate-500">Tidak ada pengguna ditemukan.</td></tr>
            )}
          </tbody>
        </table>
        <div className="flex items-center justify-between border-t border-slate-200 p-4 text-xs text-slate-500">
          <span>Menampilkan 1 – {list.length} dari 1.240 pengguna</span>
          <div className="flex gap-1">
            {['‹', '1', '2', '3', '›'].map((p) => (
              <button key={p} className={`h-8 w-8 rounded-lg ${p === '1' ? 'bg-pavo-700 font-bold text-white' : 'hover:bg-slate-100'}`}>{p}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}