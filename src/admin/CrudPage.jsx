import { useState } from 'react'
import { Pencil, Plus, Power, Search, Trash2, X } from 'lucide-react'
import { ConfirmModal } from '../components/ui'

const statusStyle = (s) =>
  s === 'Aktif'
    ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
    : 'bg-red-50 text-red-700 ring-red-200'

function FormModal({ title, fields, values, setValues, onCancel, onSubmit }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true">
      <form
        onSubmit={(e) => { e.preventDefault(); onSubmit() }}
        className="w-full max-w-md space-y-4 rounded-2xl bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">{title}</h2>
          <button type="button" onClick={onCancel} aria-label="Tutup"><X className="h-5 w-5 text-slate-400" /></button>
        </div>
        {fields.map((f) => (
          <label key={f.key} className="block">
            <span className="mb-1.5 block text-sm font-semibold text-slate-700">{f.label}</span>
            {f.options ? (
              <select
                className="input" required value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              >
                <option value="">Pilih...</option>
                {f.options.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : (
              <input
                className="input" required type={f.type || 'text'} placeholder={f.placeholder}
                value={values[f.key] ?? ''}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              />
            )}
          </label>
        ))}
        <div className="flex justify-end gap-3 pt-2">
          <button type="button" onClick={onCancel} className="btn-outline">Batal</button>
          <button className="btn-primary">Simpan</button>
        </div>
      </form>
    </div>
  )
}

export default function CrudPage({ title, subtitle, addLabel, columns, fields, initial, noun }) {
  const [rows, setRows] = useState(initial)
  const [q, setQ] = useState('')
  const [form, setForm] = useState(null) // { id|null, values }
  const [toDelete, setToDelete] = useState(null)

  const list = rows.filter((r) => Object.values(r).join(' ').toLowerCase().includes(q.toLowerCase()))
  const activeCount = rows.filter((r) => r.status === 'Aktif').length

  const save = () => {
    if (form.id) {
      setRows(rows.map((r) => (r.id === form.id ? { ...r, ...form.values } : r)))
    } else {
      setRows([{ id: Date.now(), status: 'Aktif', ...form.values }, ...rows])
    }
    setForm(null)
  }

  const toggle = (id) =>
    setRows(rows.map((r) => (r.id === id ? { ...r, status: r.status === 'Aktif' ? 'Nonaktif' : 'Aktif' } : r)))

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">{title}</h1>
          <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
        </div>
        <button className="btn-primary" onClick={() => setForm({ id: null, values: {} })}>
          <Plus className="h-4 w-4" /> {addLabel}
        </button>
      </div>

      <div className="card flex flex-wrap items-center justify-between gap-3 p-3">
        <div className="flex gap-2 text-sm font-semibold">
          <span className="rounded-full bg-pavo-700 px-4 py-1.5 text-white">Semua ({rows.length})</span>
          <span className="rounded-full px-4 py-1.5 text-slate-600">Aktif ({activeCount})</span>
          <span className="rounded-full px-4 py-1.5 text-slate-600">Nonaktif ({rows.length - activeCount})</span>
        </div>
        <div className="relative min-w-52 max-w-xs flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input className="input pl-9" placeholder={`Cari ${noun}...`} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      <div className="card overflow-x-auto">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-slate-200 text-[11px] font-bold uppercase tracking-wide text-slate-500">
            <tr>
              {columns.map((c) => <th key={c.key} className="p-4">{c.label}</th>)}
              <th className="p-4">Status</th>
              <th className="p-4 text-center">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {list.map((r) => (
              <tr key={r.id}>
                {columns.map((c, i) => (
                  <td key={c.key} className={`p-4 ${i === 0 ? 'font-semibold' : 'text-slate-600'}`}>{r[c.key]}</td>
                ))}
                <td className="p-4">
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${statusStyle(r.status)}`}>
                    {r.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-center gap-2">
                    <button onClick={() => setForm({ id: r.id, values: { ...r } })} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" title="Ubah">
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button onClick={() => toggle(r.id)} className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" title="Aktif / nonaktifkan">
                      <Power className="h-4 w-4" />
                    </button>
                    <button onClick={() => setToDelete(r)} className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50" title="Hapus">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {list.length === 0 && (
              <tr><td colSpan={columns.length + 2} className="p-10 text-center text-slate-500">Tidak ada data ditemukan.</td></tr>
            )}
          </tbody>
        </table>
        <div className="border-t border-slate-200 p-4 text-xs text-slate-500">
          Menampilkan {list.length} dari {rows.length} data
        </div>
      </div>

      {form && (
        <FormModal
          title={form.id ? `Ubah ${noun}` : addLabel}
          fields={fields}
          values={form.values}
          setValues={(values) => setForm({ ...form, values })}
          onCancel={() => setForm(null)}
          onSubmit={save}
        />
      )}

      <ConfirmModal
        open={!!toDelete}
        title={`Hapus ${noun} ini?`}
        text="Data yang dihapus tidak dapat dikembalikan."
        confirmLabel="Hapus"
        onCancel={() => setToDelete(null)}
        onConfirm={() => { setRows(rows.filter((r) => r.id !== toDelete.id)); setToDelete(null) }}
      />
    </div>
  )
}   