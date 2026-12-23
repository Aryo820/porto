export const navLinks = [
  { id: "beranda", label: "Beranda" },
  { id: "proyek", label: "Proyek" },
  { id: "tentang", label: "Tentang" },
  { id: "keahlian", label: "Keahlian" },
  { id: "kontak", label: "Kontak" },
] as const;

export type ProjectId = "jagadosis" | "examseal" | "attendio" | "weblaundry";

export type Project = {
  id: ProjectId;
  index: string;
  title: string;
  tagline: string;
  category: string;
  track: "mobile" | "web";
  stack: string[];
  summary: string;
  overview: string;
  problem: string;
  solution: string;
  features: string[];
};

export const projects: Project[] = [
  {
    id: "jagadosis",
    index: "01",
    title: "JagaDosis",
    tagline: "Pengingat jadwal minum obat",
    category: "Aplikasi mobile",
    track: "mobile",
    stack: ["Flutter", "Firebase", "Local Notification"],
    summary: "Aplikasi pengingat obat dengan jadwal otomatis, riwayat konsumsi, dan pemantauan kepatuhan.",
    overview:
      "JagaDosis adalah aplikasi mobile yang membantu pengguna mengelola jadwal konsumsi obat secara lebih teratur. Aplikasi menyediakan pengingat minum obat otomatis, mencatat riwayat konsumsi, dan memantau kepatuhan pengguna terhadap jadwal pengobatan. Sistem akun dan penyimpanan data berbasis cloud membuat informasinya mudah dikelola dan terintegrasi.",
    problem: "Pengguna sering lupa jadwal minum obat dan sulit memantau kepatuhan pengobatan secara konsisten.",
    solution: "JagaDosis mengirim pengingat otomatis, mencatat riwayat konsumsi, dan menyimpan data di cloud agar jadwal mudah dipantau.",
    features: ["Pengingat jadwal minum obat otomatis", "Pencatatan riwayat konsumsi obat", "Pemantauan kepatuhan terhadap jadwal pengobatan", "Sistem akun pengguna", "Penyimpanan data berbasis cloud"],
  },
  {
    id: "examseal",
    index: "02",
    title: "ExamSeal",
    tagline: "Pengawasan ujian digital",
    category: "Aplikasi mobile",
    track: "mobile",
    stack: ["Flutter", "Firebase", "QR Code Scanner"],
    summary: "Aplikasi pengawasan ujian digital dengan sesi berbasis QR Code dan pencatatan aktivitas.",
    overview:
      "ExamSeal membantu pelaksanaan ujian digital agar lebih tertib dan terkontrol. Guru dapat membuat sesi ujian dan membagikan akses lewat QR Code, sementara peserta bergabung dengan memindai kode tersebut. Aktivitas ujian tercatat, akses dibatasi saat terjadi pelanggaran, dan pengawas mengonfirmasi proses penyelesaian maupun pengulangan ujian.",
    problem: "Pelaksanaan ujian digital rawan tidak tertib karena akses peserta dan aktivitas selama ujian sulit dikontrol.",
    solution: "ExamSeal mengelola sesi lewat QR Code, mencatat aktivitas, membatasi akses saat pelanggaran, dan mengonfirmasi hasil ujian lewat pengawas.",
    features: [
      "Guru membuat sesi ujian dan membagikan akses lewat QR Code",
      "Peserta bergabung dengan memindai QR Code",
      "Pencatatan aktivitas selama ujian berlangsung",
      "Pembatasan akses ketika terjadi pelanggaran",
      "Konfirmasi pengawas untuk menyelesaikan atau mengulang ujian",
    ],
  },
  {
    id: "attendio",
    index: "03",
    title: "Attendio",
    tagline: "Absensi peserta pelatihan",
    category: "Aplikasi mobile",
    track: "mobile",
    stack: ["Flutter", "Firebase", "Geolocation"],
    summary: "Absensi peserta pelatihan dengan verifikasi lokasi, pengajuan izin, dan statistik kehadiran.",
    overview:
      "Attendio mempermudah pencatatan dan pemantauan kehadiran peserta pelatihan secara digital. Peserta dapat mendaftar dan masuk, melakukan absensi masuk dan keluar dengan verifikasi lokasi, mengajukan izin, serta memantau riwayat dan statistik kehadiran. Profil dan informasi pelatihan juga dikelola dalam aplikasi.",
    problem: "Pencatatan kehadiran peserta pelatihan masih manual sehingga rawan salah catat dan lambat direkap.",
    solution: "Attendio mendigitalkan absensi masuk dan keluar dengan verifikasi lokasi, pengajuan izin, serta riwayat dan statistik kehadiran.",
    features: ["Pendaftaran dan login peserta", "Absensi masuk dan keluar dengan verifikasi lokasi", "Pengajuan izin", "Riwayat dan statistik kehadiran", "Pengelolaan profil dan informasi pelatihan"],
  },
  {
    id: "weblaundry",
    index: "04",
    title: "Web Laundry",
    tagline: "Manajemen operasional laundry",
    category: "Aplikasi web",
    track: "web",
    stack: ["PHP", "MySQL"],
    summary: "Aplikasi manajemen laundry untuk pelanggan, pesanan, pembayaran, hingga laporan transaksi.",
    overview:
      "Web Laundry membantu pengelolaan operasional usaha laundry, mulai dari pendataan pelanggan, pengelolaan layanan, pencatatan pesanan, hingga proses pembayaran. Pemilik usaha dapat memantau status cucian, mencetak struk, melihat laporan transaksi, dan mengatur hak akses pengguna sesuai peran.",
    problem: "Pesanan, pembayaran, dan status cucian yang dicatat manual menyulitkan pemilik memantau operasional laundry.",
    solution: "Web Laundry menyatukan data pelanggan, layanan, pesanan, dan pembayaran, lengkap dengan struk, laporan transaksi, dan hak akses per peran.",
    features: ["Pendataan pelanggan dan layanan", "Pencatatan pesanan dan pembayaran", "Pemantauan status cucian", "Pencetakan struk", "Laporan transaksi", "Hak akses pengguna berdasarkan peran"],
  },
];

export const heroStats = [
  { title: "4 PROYEK", label: "Aplikasi web & mobile" },
  { title: "4 SERTIFIKASI", label: "Sertifikasi Kompetensi BNSP" },
] as const;

export const techRail = ["Flutter", "Firebase", "PHP", "MySQL", "REST API"] as const;

export type SkillGroupId = "mobile" | "web" | "database" | "tools";
export type SkillAccent = "primary" | "secondary" | "highlight";

export type SkillItem = {
  name: string;
  note: string;
};

export type SkillGroup = {
  id: SkillGroupId;
  title: string;
  description: string;
  accent: SkillAccent;
  items: SkillItem[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "mobile",
    title: "Mobile",
    accent: "primary",
    description: "Aplikasi cross-platform dengan Flutter dan Firebase, dari notifikasi hingga verifikasi lokasi.",
    items: [
      {
        name: "Flutter",
        note: "Dipakai untuk membangun JagaDosis, ExamSeal, dan Attendio sebagai aplikasi mobile cross-platform.",
      },

      {
        name: "Local Notification",
        note: "Mengirim pengingat jadwal minum obat otomatis di JagaDosis.",
      },
      {
        name: "QR Code Scanner",
        note: "Memindai QR Code untuk bergabung ke sesi ujian di ExamSeal.",
      },
      {
        name: "Geolocation",
        note: "Memverifikasi lokasi peserta saat absensi masuk dan keluar di Attendio.",
      },
    ],
  },
  {
    id: "web",
    title: "Web",
    accent: "secondary",
    description: "Tampilan responsif, pengelolaan data, dan integrasi layanan untuk aplikasi web.",
    items: [
      {
        name: "HTML",
        note: "Menyusun struktur halaman yang semantik dan mudah diakses.",
      },
      {
        name: "CSS",
        note: "Membangun tata letak responsif yang rapi di berbagai ukuran layar.",
      },
      {
        name: "JavaScript",
        note: "Menambahkan interaksi dan logika antarmuka yang responsif terhadap pengguna.",
      },
      {
        name: "PHP",
        note: "Mengelola logika server, data pesanan, dan laporan transaksi di Web Laundry.",
      },
      {
        name: "REST API",
        note: "Menghubungkan aplikasi dengan layanan eksternal dan mengolah pertukaran data.",
      },
    ],
  },
  {
    id: "database",
    title: "Database",
    accent: "primary",
    description: "Merancang struktur data dan menyimpan informasi agar mudah dikelola.",
    items: [
      {
        name: "MySQL",
        note: "Menyimpan data pelanggan, layanan, pesanan, dan pembayaran di Web Laundry.",
      },
      {
        name: "Firebase",
        note: "Menyimpan data akun dan riwayat konsumsi obat di JagaDosis serta data operasional aplikasi mobile.",
      },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    accent: "highlight",
    description: "Kolaborasi kode dan pengelolaan versi untuk kebutuhan produk.",
    items: [
      {
        name: "Git",
        note: "Mengelola versi kode dan perubahan proyek secara terstruktur.",
      },
      {
        name: "GitHub",
        note: "Menyimpan repositori dan berkolaborasi dalam pengembangan proyek.",
      },
    ],
  },
];

export const certifications = [
  {
    year: "2019",
    title: "Desain Grafis",
    issuer: "PPKPI",
    summary: "Membuat desain logo, brosur, banner, dan poster menggunakan Adobe Illustrator.",
  },
  {
    year: "2023",
    title: "Video Editor",
    issuer: "PPKD Jakarta Timur",
    summary: "Merancang storyboard dan konsep visual untuk konten promosi.",
  },
  {
    year: "2025",
    title: "Web Programming",
    issuer: "PPKD Jakarta Pusat",
    summary: "Membangun tampilan responsif dengan HTML, CSS, JavaScript, lalu mengolah data dengan PHP, MySQL, dan REST API.",
  },
  {
    year: "2026",
    title: "Mobile Developer",
    issuer: "PPKD Jakarta Pusat",
    summary: "Mengembangkan aplikasi cross-platform dengan Flutter, REST API, dan Firebase.",
  },
] as const;

export const contact = {
  email: "aryopramudityas99@gmail.com",
  phoneDisplay: "0898-7002-882",
  phoneRaw: "08987002882",
  whatsappUrl: "https://wa.me/628987002882",
  githubUrl: "https://github.com/Aryo820",
  githubLabel: "github.com/Aryo820",
} as const;
