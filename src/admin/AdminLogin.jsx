import { Link, useNavigate } from 'react-router-dom'
import { Field } from '../components/ui'

export default function AdminLogin() {
  const nav = useNavigate()
  return (
    <div className="grid min-h-screen bg-white md:grid-cols-2">
      <div className="flex flex-col justify-center px-10 py-12 md:px-20">
        <h1 className="text-3xl font-extrabold text-pavo-800">Selamat Datang di Portal PAVO</h1>
        <p className="mt-3 max-w-sm text-sm text-slate-600">
          Sampaikan aspirasi warga, pantau perkembangan pembangunan, dan akses transparansi administrasi desa secara langsung, mudah, dan aman.
        </p>
      </div>
      <div className="flex items-center justify-center bg-slate-50 p-6">
        <form
          onSubmit={(e) => { e.preventDefault(); nav('/admin') }}
          className="card w-full max-w-sm space-y-4 p-6"
        >
          <h2 className="text-lg font-bold">Masuk ke PAVO</h2>
          <Field label="Nomor Identitas (NIK / WhatsApp / Email)">
            <input className="input" placeholder="Contoh: 3578xxxxxxxx0002" required />
          </Field>
          <Field label="Kata Sandi / PIN">
            <input type="password" className="input" placeholder="Masukkan digit PIN atau kata sandi" required />
          </Field>
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2"><input type="checkbox" /> Ingat saya</label>
            <a href="#" className="text-pavo-700">Lupa Kata Sandi?</a>
          </div>
          <button className="btn-primary w-full">Masuk</button>
          <Link to="/" className="block text-center text-xs text-slate-500">← Kembali ke portal warga</Link>
        </form>
      </div>
    </div>
  )
}