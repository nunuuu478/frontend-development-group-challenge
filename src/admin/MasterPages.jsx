import CrudPage from './CrudPage'

const jabatanList = ['Kepala Desa', 'Sekretaris Desa', 'Kaur Perencanaan', 'Admin Pelayanan', 'Petugas Lapangan']

export function Petugas() {
  return (
    <CrudPage
      title="Manajemen Petugas"
      subtitle="Kelola data aparatur dan petugas lapangan yang menangani verifikasi serta tindak lanjut laporan warga."
      addLabel="Tambah Petugas"
      noun="petugas"
      columns={[
        { key: 'name', label: 'Nama Petugas' },
        { key: 'role', label: 'Jabatan' },
        { key: 'area', label: 'Wilayah Tugas' },
        { key: 'phone', label: 'WhatsApp' },
      ]}
      fields={[
        { key: 'name', label: 'Nama Lengkap', placeholder: 'Contoh: Agus Santoso, S.T' },
        { key: 'role', label: 'Jabatan', options: jabatanList },
        { key: 'area', label: 'Wilayah Tugas', placeholder: 'Contoh: Dusun Krajan' },
        { key: 'phone', label: 'Nomor WhatsApp', type: 'tel', placeholder: '08xx-xxxx-xxxx' },
      ]}
      initial={[
        { id: 1, name: 'H. Rahmat Hidayat, S.Sos', role: 'Kepala Desa', area: 'Seluruh Desa', phone: '0812-3456-0001', status: 'Aktif' },
        { id: 2, name: 'Siti Rahmah, S.AP', role: 'Sekretaris Desa', area: 'Seluruh Desa', phone: '0812-3456-0002', status: 'Aktif' },
        { id: 3, name: 'Agus Santoso, S.T', role: 'Kaur Perencanaan', area: 'Dusun Krajan', phone: '0812-3456-0003', status: 'Aktif' },
        { id: 4, name: 'Budi Prasetyo', role: 'Admin Pelayanan', area: 'Balai Desa', phone: '0812-3456-0004', status: 'Aktif' },
        { id: 5, name: 'Hadi Wijaya', role: 'Petugas Lapangan', area: 'Dusun Sukamaju', phone: '0812-3456-0005', status: 'Nonaktif' },
      ]}
    />
  )
}

export function Kategori() {
  return (
    <CrudPage
      title="Manajemen Kategori"
      subtitle="Atur klasifikasi aduan dan aspirasi beserta target waktu penanganannya (SLA)."
      addLabel="Tambah Kategori"
      noun="kategori"
      columns={[
        { key: 'name', label: 'Nama Kategori' },
        { key: 'team', label: 'Tim Penanggung Jawab' },
        { key: 'sla', label: 'Target SLA' },
      ]}
      fields={[
        { key: 'name', label: 'Nama Kategori', placeholder: 'Contoh: Infrastruktur & Jalan' },
        { key: 'team', label: 'Tim Penanggung Jawab', placeholder: 'Contoh: PUPR' },
        { key: 'sla', label: 'Target SLA', placeholder: 'Contoh: 3 Hari' },
      ]}
      initial={[
        { id: 1, name: 'Infrastruktur & Jalan', team: 'PUPR', sla: '3 Hari', status: 'Aktif' },
        { id: 2, name: 'Lingkungan & Kebersihan', team: 'Kesra', sla: '2 Hari', status: 'Aktif' },
        { id: 3, name: 'Penerangan & Fasum', team: 'PUPR', sla: '3 Hari', status: 'Aktif' },
        { id: 4, name: 'Administrasi & Layanan', team: 'Pelayanan', sla: '1 Hari', status: 'Aktif' },
      ]}
    />
  )
}

export function Wilayah() {
  return (
    <CrudPage
      title="Manajemen Wilayah"
      subtitle="Kelola dusun dan lingkungan yang menjadi cakupan layanan PAVO."
      addLabel="Tambah Wilayah"
      noun="wilayah"
      columns={[
        { key: 'name', label: 'Nama Dusun' },
        { key: 'head', label: 'Kepala Dusun' },
        { key: 'rw', label: 'Jumlah RW' },
        { key: 'rt', label: 'Jumlah RT' },
      ]}
      fields={[
        { key: 'name', label: 'Nama Dusun', placeholder: 'Contoh: Dusun Krajan' },
        { key: 'head', label: 'Kepala Dusun', placeholder: 'Nama kepala dusun' },
        { key: 'rw', label: 'Jumlah RW', type: 'number' },
        { key: 'rt', label: 'Jumlah RT', type: 'number' },
      ]}
      initial={[
        { id: 1, name: 'Dusun Krajan', head: 'Pak Sutrisno', rw: 3, rt: 9, status: 'Aktif' },
        { id: 2, name: 'Dusun Sukamaju', head: 'Pak Wahyudi', rw: 2, rt: 6, status: 'Aktif' },
        { id: 3, name: 'Dusun Mawar', head: 'Bu Lestari', rw: 2, rt: 5, status: 'Aktif' },
      ]}
    />
  )
}

export function Jabatan() {
  return (
    <CrudPage
      title="Manajemen Jabatan"
      subtitle="Atur jabatan aparatur beserta tingkat hak akses di panel administrator."
      addLabel="Tambah Jabatan"
      noun="jabatan"
      columns={[
        { key: 'name', label: 'Nama Jabatan' },
        { key: 'access', label: 'Hak Akses' },
        { key: 'count', label: 'Jumlah Petugas' },
      ]}
      fields={[
        { key: 'name', label: 'Nama Jabatan', placeholder: 'Contoh: Kaur Perencanaan' },
        { key: 'access', label: 'Hak Akses', options: ['Super Admin', 'Verifikator', 'Pelaksana Lapangan', 'Pengamat'] },
        { key: 'count', label: 'Jumlah Petugas', type: 'number' },
      ]}
      initial={[
        { id: 1, name: 'Kepala Desa', access: 'Super Admin', count: 1, status: 'Aktif' },
        { id: 2, name: 'Sekretaris Desa', access: 'Super Admin', count: 1, status: 'Aktif' },
        { id: 3, name: 'Kaur Perencanaan', access: 'Verifikator', count: 2, status: 'Aktif' },
        { id: 4, name: 'Admin Pelayanan', access: 'Verifikator', count: 2, status: 'Aktif' },
        { id: 5, name: 'Petugas Lapangan', access: 'Pelaksana Lapangan', count: 8, status: 'Aktif' },
      ]}
    />
  )
}