import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ConfirmModal, Field } from '../components/ui'

export default function Register() {
  const nav = useNavigate()
  const [open, setOpen] = useState(false)
  const [agree, setAgree] = useState(false)

  return (
    <div className="min-h-screen bg-white px-4 py-10">
      <form
        onSubmit={(e) => { e.preventDefault(); setOpen(true) }}
        className="mx-auto max-w-md space-y-4"
      >
        <h1 className="text-center text-xl font-bold">Daftar Akun Warga PAVO</h1>
        <p className="text-center text-sm text-slate-500">
          Daftarkan akun Anda untuk menyampaikan aduan, memantau laporan, dan menerima notifikasi.
        </p>
        <div className="rounded-lg bg-pavo-50 p-3 text-xs text-pavo-800">
          Keamanan Data Warga Dijamin. Data NIK hanya dipakai untuk verifikasi warga Desa Sukamaju.
        </div>
        <Field label="Nomor Induk Kependudukan (NIK) *" hint="16 digit sesuai KTP.">
          <input className="input" inputMode="numeric" maxLength={16} placeholder="16 digit angka NIK" required />
        </Field>
        <Field label="Nama Lengkap *"><input className="input" placeholder="Contoh: Budi Santoso" required /></Field>
        <Field label="Nomor WhatsApp *"><input className="input" inputMode="tel" placeholder="08xx-xxxx-xxxx" required /></Field>
        <div className="grid grid-cols-3 gap-3">
          <div className="col-span-2">
            <Field label="Pilih Dusun Tempat Tinggal *">
              <select className="input" required>
                <option value="">Pilih Dusun / Lingkungan</option>
                <option>Dusun Krajan</option>
                <option>Dusun Sukamaju</option>
                <option>Dusun Tengah</option>
              </select>
            </Field>
          </div>
          <Field label="Nomor RT *"><input className="input" placeholder="01" required /></Field>
        </div>
        <Field label="Buat Kata Sandi *"><input type="password" className="input" minLength={8} required /></Field>
        <Field label="Konfirmasi Kata Sandi *"><input type="password" className="input" minLength={8} required /></Field>
        <label className="flex items-start gap-2 text-xs text-slate-600">
          <input type="checkbox" className="mt-0.5" checked={agree} onChange={(e) => setAgree(e.target.checked)} />
          Saya menyetujui kebijakan privasi dan menyatakan data yang saya isi benar sesuai identitas.
        </label>
        <button className="btn-primary w-full" disabled={!agree}>Daftar Akun Sekarang</button>
        <p className="text-center text-xs text-slate-500">
          Sudah punya akun? <a href="/masuk" className="font-semibold text-pavo-700">Masuk di sini</a>
        </p>
        <div className="rounded-lg bg-blue-50 p-3 text-xs text-blue-800">
          Perlu Bantuan Pendaftaran Langsung? Kunjungi Balai Desa pada jam pelayanan.
        </div>
      </form>

      <ConfirmModal
        open={open}
        title="Apakah Anda yakin ingin melanjutkan?"
        text="Setelah akun berhasil daftar, petugas akan memeriksa data anda. Jika valid, anda akan dihubungi petugas melalui WhatsApp."
        confirmLabel="Daftar"
        onCancel={() => setOpen(false)}
        onConfirm={() => nav('/masuk')}
      />
    </div>
  )
}