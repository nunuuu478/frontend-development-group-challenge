import { useState } from "react";
import {
  MessageSquarePlus,
  Bell,
  ChevronDown,
  CirclePlay,
  Inbox,
  ClipboardList,
  CircleCheck,
  Lightbulb,
  TrendingUp,
  Landmark,
  Timer,
  Wrench,
  ThumbsUp,
  ArrowRight,
  ShieldCheck,
  Clock,
  EyeOff,
  Signal,
  Phone,
  Mail,
  MapPin,
  Building2,
  Paperclip,
} from "lucide-react";
import "./App.css";

import heroImg from "./assets/hero.png";
import profileImg from "./assets/profile.png";
import laporan1 from "./assets/laporan-1.png";
import laporan2 from "./assets/laporan-2.png";
import laporan3 from "./assets/laporan-3.png";

/* ============================================================
   DATA
   Semua teks ada di sini supaya gampang diganti tanpa
   mengubah tampilan.
   ============================================================ */

const NAV_LINKS = ["Beranda", "Cara Melapor", "Pantau Laporan", "Tentang Kami"];

const STATS = [
  {
    label: "Total Pengaduan Warga",
    value: "1.428",
    note: "+12 laporan minggu ini",
    icon: Inbox,
    noteIcon: TrendingUp,
    tone: "green",
  },
  {
    label: "Sedang Ditindaklanjuti",
    value: "34",
    note: "Dalam penanganan tim teknis",
    icon: ClipboardList,
    tone: "orange",
    dot: true,
  },
  {
    label: "Selesai Ditangani",
    value: "1.382",
    note: "Tingkat penyelesaian 96.8%",
    icon: CircleCheck,
    noteIcon: CircleCheck,
    tone: "green",
  },
  {
    label: "Aspirasi Terkumpul",
    value: "286",
    note: "Agenda Musrenbangdes 2024",
    icon: Lightbulb,
    noteIcon: Landmark,
    tone: "green",
  },
];

const STEPS = [
  {
    title: "Tulis Laporan",
    desc: "Ceritakan kendala jalan rusak, irigasi mampet, tumpukan sampah, atau ide fasilitas umum secara jelas melalui formulir daring.",
    tag: "Bisa lampirkan foto kendala",
    tagIcon: Paperclip,
    tone: "green",
  },
  {
    title: "Verifikasi Cepat",
    desc: "Aparatur dan ketua RW setempat memverifikasi keabsahan laporan dalam waktu maksimal 1x24 jam kerja.",
    tag: "Status via SMS & Portal",
    tagIcon: Timer,
    tone: "green",
  },
  {
    title: "Tindak Lanjut Nyata",
    desc: "Tim teknis desa bersama pamong langsung turun ke lapangan membawa alat material untuk tindakan perbaikan.",
    tag: "Gotong royong teknis desa",
    tagIcon: Wrench,
    tone: "orange",
  },
  {
    title: "Selesai & Transparan",
    desc: "Foto bukti hasil penyelesaian diunggah ke publik, anggaran dijelaskan, dan warga dapat memberi ulasan kepuasan.",
    tag: "Akuntabel & Terbuka",
    tagIcon: CircleCheck,
    tone: "green",
  },
];

const REPORTS = [
  {
    category: "Infrastruktur",
    status: "Selesai",
    statusTone: "done",
    ticket: "Tiket #SD-2024-0412 • 3 hari lalu",
    title: "Perbaikan Penerangan Jalan RT 04 Dusun Krajan",
    desc: "Lampu penerangan jalan utama dekat tikungan makam mati selama 2 minggu, telah diganti dengan lampu LED baru.",
    imageLabel: "Bukti Selesai Tim Teknis",
    image: laporan1,
    supporters: "42 Warga Mendukung",
    place: "RW 04 Dusun Krajan",
  },
  {
    category: "Lingkungan",
    status: "Sedang Diproses",
    statusTone: "process",
    ticket: "Tiket #SD-2024-0518 • 1 jam lalu",
    title: "Pengadaan Bank Sampah Terpadu RW 02",
    desc: "Warga mengusulkan tempat pemilahan sampah organik dan anorganik terpadu guna mencegah pencemaran sungai.",
    imageLabel: "Koordinasi Dinas LH",
    image: laporan2,
    supporters: "89 Warga Mendukung",
    place: "RW 02 Sukamaju",
  },
  {
    category: "Usulan Aspirasi",
    status: "Terverifikasi",
    statusTone: "verified",
    ticket: "Tiket #SD-2024-0604 • 5 jam lalu",
    title: "Pelatihan Digital Marketing UMKM Keripik Singkong",
    desc: "Pemberdayaan kelompok ibu-ibu PKK dan pemuda karang taruna untuk pemasaran produk olahan lokal.",
    imageLabel: "Masuk RKPDes 2025",
    image: laporan3,
    supporters: "115 Warga Mendukung",
    place: "Karang Taruna RW 01",
  },
];

const FAQS = [
  {
    q: "Apakah identitas dan data pribadi saya aman saat melapor?",
    a: "Ya. Data pribadi hanya dilihat oleh petugas verifikasi desa dan tidak ditampilkan ke publik. Yang tampil hanya isi laporan dan lokasi umum (RT/RW).",
    icon: ShieldCheck,
  },
  {
    q: "Berapa lama proses verifikasi laporan saya berlangsung?",
    a: "Verifikasi dilakukan maksimal 1x24 jam kerja. Kamu bisa memantau statusnya lewat portal atau SMS.",
    icon: Clock,
  },
  {
    q: "Apakah laporan bisa diajukan secara rahasia untuk kendala sensitif?",
    a: "Bisa. Pilih opsi laporan rahasia saat mengisi formulir, maka nama kamu hanya diketahui petugas yang berwenang.",
    icon: EyeOff,
  },
  {
    q: "Bagaimana cara melampirkan foto jika sambungan internet pedukuhan lemah?",
    a: "Kamu bisa mengirim laporan teks dulu, lalu menambahkan foto saat sinyal membaik. Atau datang langsung ke Balai Desa pada jam pelayanan.",
    icon: Signal,
  },
];

/* ============================================================
   KOMPONEN-KOMPONEN
   Satu komponen = satu bagian halaman.
   ============================================================ */

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand">
        <strong>SuaraDesa</strong>
        <span>Portal Aspirasi Warga</span>
      </div>

      <nav className="nav-links">
        {NAV_LINKS.map((link, i) => (
          <a key={link} href="#" className={i === 0 ? "active" : ""}>
            {link}
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button className="icon-btn primary" aria-label="Buat laporan">
          <MessageSquarePlus size={18} />
        </button>
        <button className="icon-btn bell" aria-label="Notifikasi">
          <Bell size={18} />
          <span className="badge" />
        </button>
        <div className="profile">
          <img className="avatar" src={profileImg} alt="Foto profil Pak Joko" />
          <div className="profile-text">
            <strong>Pak Joko</strong>
            <span>Warga RW 03</span>
          </div>
          <ChevronDown size={14} />
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" style={{ "--hero-img": `url(${heroImg})` }}>
      <div className="hero-content">
        <h1>
          Suara Warga,
          <br />
          <span className="accent">Langkah Nyata</span> untuk Desa
        </h1>
        <p>
          Sampaikan aspirasi pembangunan dan pengaduan fasilitas lingkungan Anda
          dengan mudah, aman, dan transparan. Bersama wujudkan desa yang maju,
          tanggap, dan berdaya.
        </p>
        <div className="hero-buttons">
          <button className="btn btn-primary">
            <MessageSquarePlus size={16} /> Buat Laporan Sekarang
          </button>
          <button className="btn btn-ghost">
            <CirclePlay size={16} /> Lihat Alur Kerja & Verifikasi
          </button>
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat }) {
  const Icon = stat.icon;
  const NoteIcon = stat.noteIcon;
  return (
    <div className="card stat-card">
      <div className="stat-top">
        <span>{stat.label}</span>
        <div className={`icon-circle ${stat.tone}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className={`stat-value ${stat.tone}`}>{stat.value}</div>
      <div className="stat-note">
        {stat.dot ? <span className="dot" /> : <NoteIcon size={13} />}
        {stat.note}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="section stats">
      <div className="section-head split">
        <div>
          <small className="eyebrow">Transparansi Kinerja Publik</small>
          <h2>Capaian Aspirasi & Penanganan</h2>
        </div>
        <p className="muted narrow">
          Semua catatan laporan masuk, verifikasi berkas, dan anggaran perbaikan
          dicatat secara terbuka dan dapat dipantau seluruh rukun warga.
        </p>
      </div>
      <div className="grid-4">
        {STATS.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>
    </section>
  );
}

function Steps() {
  return (
    <section className="section">
      <div className="section-head center">
        <small className="eyebrow">Langkah Praktis</small>
        <h2>4 Langkah Mudah Pengaduan Warga</h2>
        <p className="muted">
          Proses penyampaian kendala dan usulan dirancang ramah bagi seluruh
          warga tanpa birokrasi rumit.
        </p>
      </div>
      <div className="grid-4">
        {STEPS.map((step, i) => {
          const TagIcon = step.tagIcon;
          return (
            <div className="card step-card" key={step.title}>
              <div className={`step-number ${step.tone}`}>{i + 1}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              <div className={`step-tag ${step.tone}`}>
                <TagIcon size={13} /> {step.tag}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function ReportCard({ report }) {
  return (
    <article className="card report-card">
      <div className="report-top">
        <span className="chip">{report.category}</span>
        <span className={`status ${report.statusTone}`}>
          <span className="dot" /> {report.status}
        </span>
      </div>
      <small className="ticket">{report.ticket}</small>
      <h3>{report.title}</h3>
      <p>{report.desc}</p>

      <div className="report-photo">
        <img src={report.image} alt={report.title} />
        <span className="photo-label">{report.imageLabel}</span>
      </div>

      <div className="report-footer">
        <span className="supporters">
          <ThumbsUp size={15} /> {report.supporters}
        </span>
        <span className="place">{report.place}</span>
      </div>
    </article>
  );
}

function Reports() {
  return (
    <section className="section tinted">
      <div className="section-head split">
        <div>
          <small className="eyebrow">Keterbukaan Publik</small>
          <h2>Aspirasi & Pengaduan Terkini</h2>
          <p className="muted">
            Lihat perkembangan laporan warga yang sedang berlangsung dan berikan
            dukungan nyata.
          </p>
        </div>
        <a href="#" className="link-more">
          Lihat Semua 1.428 Laporan <ArrowRight size={15} />
        </a>
      </div>
      <div className="grid-3">
        {REPORTS.map((r) => (
          <ReportCard key={r.title} report={r} />
        ))}
      </div>
    </section>
  );
}

function Faq() {
  // openIndex menyimpan nomor pertanyaan yang sedang terbuka.
  // null = semua tertutup.
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="section">
      <div className="section-head center">
        <small className="eyebrow">Tanya Jawab Warga</small>
        <h2>Pertanyaan yang Sering Diajukan</h2>
        <p className="muted">
          Pelajari lebih lanjut mengenai hak kerahasiaan, alur peninjauan, dan
          ketentuan penyampaian laporan di Desa Sukamaju.
        </p>
      </div>

      <div className="faq-list">
        {FAQS.map((item, i) => {
          const Icon = item.icon;
          const isOpen = openIndex === i;
          return (
            <div className={`faq-item ${isOpen ? "open" : ""}`} key={item.q}>
              <button
                className="faq-question"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
              >
                <Icon size={17} />
                <span>{item.q}</span>
                <ChevronDown size={17} className="chevron" />
              </button>
              {isOpen && <p className="faq-answer">{item.a}</p>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <Building2 size={26} />
          <div>
            <h4>Pemerintah Desa Sukamaju Berseri</h4>
            <p>
              Sistem saluran aspirasi dan pengaduan terintegrasi, transparan,
              dan terpercaya bagi kemajuan masyarakat rukun warga dan pedukuhan
              se-Desa Sukamaju.
            </p>
          </div>
        </div>

        <div>
          <h4>Layanan Aduan & Kontak</h4>
          <ul className="contact-list">
            <li>
              <Phone size={15} /> Call Center: 0812-3456-7890
            </li>
            <li>
              <Mail size={15} /> aduan@sukamaju.desa.id
            </li>
            <li>
              <MapPin size={15} /> Jl. Raya Desa Sukamaju No. 12
            </li>
          </ul>
        </div>

        <div>
          <h4>Jam Pelayanan Balai Desa</h4>
          <dl className="hours">
            <dt>Senin - Kamis:</dt>
            <dd>08.00 - 15.30 WIB</dd>
            <dt>Jumat:</dt>
            <dd>08.00 - 11.30 WIB</dd>
            <dt>Sabtu - Minggu:</dt>
            <dd>Tutup (Online Aktif)</dd>
          </dl>
        </div>

        <div>
          <h4>Navigasi Cepat</h4>
          <ul className="quick-links">
            <li><a href="#">Beranda Utama</a></li>
            <li><a href="#">Pedoman Pengaduan</a></li>
            <li><a href="#">Tracking Status Laporan</a></li>
            <li><a href="#">Musrenbang & Usulan</a></li>
            <li><a href="#">Profil Perangkat Desa</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © 2025 Pemerintah Desa Sukamaju Berseri. Hak Cipta Dilindungi
          Undang-Undang.
        </span>
        <div>
          <a href="#">Kebijakan Privasi</a>
          <a href="#">Keterbukaan Informasi Publik</a>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   APP: menyusun semua bagian jadi satu halaman
   ============================================================ */

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Steps />
        <Reports />
        <Faq />
      </main>
      <Footer />
    </>
  );
}