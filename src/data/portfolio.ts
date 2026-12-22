export const navLinks = [
  { id: 'proyek', label: 'Proyek' },
  { id: 'tentang', label: 'Tentang' },
  { id: 'pengalaman', label: 'Pengalaman' },
  { id: 'kontak', label: 'Kontak' },
] as const

export type ProjectId = 'jagadosis' | 'examseal' | 'attendio' | 'weblaundry'

export type Project = {
  id: ProjectId
  index: string
  title: string
  tagline: string
  category: string
  frame: 'phone' | 'browser'
  stack: string[]
  tint: string
  summary: string
  overview: string
  features: string[]
}

export const projects: Project[] = [
  {
    id: 'jagadosis',
    index: '01',
    title: 'JagaDosis',
    tagline: 'Pengingat jadwal minum obat',
    category: 'Aplikasi mobile',
    frame: 'phone',
    stack: ['Flutter', 'Firebase', 'Local Notification'],
    tint: '#DDE9FF',
    summary:
      'Aplikasi pengingat obat dengan jadwal otomatis, riwayat konsumsi, dan pemantauan kepatuhan.',
    overview:
      'JagaDosis adalah aplikasi mobile yang membantu pengguna mengelola jadwal konsumsi obat secara lebih teratur. Aplikasi menyediakan pengingat minum obat otomatis, mencatat riwayat konsumsi, dan memantau kepatuhan pengguna terhadap jadwal pengobatan. Sistem akun dan penyimpanan data berbasis cloud membuat informasinya mudah dikelola dan terintegrasi.',
    features: [
      'Pengingat jadwal minum obat otomatis',
      'Pencatatan riwayat konsumsi obat',
      'Pemantauan kepatuhan terhadap jadwal pengobatan',
      'Sistem akun pengguna',
      'Penyimpanan data berbasis cloud',
    ],
  },
  {
    id: 'examseal',
    index: '02',
    title: 'ExamSeal',
    tagline: 'Pengawasan ujian digital',
    category: 'Aplikasi mobile',
    frame: 'phone',
    stack: ['Flutter', 'Firebase', 'QR Code Scanner'],
    tint: '#E5F3A3',
    summary:
      'Aplikasi pengawasan ujian digital dengan sesi berbasis QR Code dan pencatatan aktivitas.',
    overview:
      'ExamSeal membantu pelaksanaan ujian digital agar lebih tertib dan terkontrol. Guru dapat membuat sesi ujian dan membagikan akses lewat QR Code, sementara peserta bergabung dengan memindai kode tersebut. Aktivitas ujian tercatat, akses dibatasi saat terjadi pelanggaran, dan pengawas mengonfirmasi proses penyelesaian maupun pengulangan ujian.',
    features: [
      'Guru membuat sesi ujian dan membagikan akses lewat QR Code',
      'Peserta bergabung dengan memindai QR Code',
      'Pencatatan aktivitas selama ujian berlangsung',
      'Pembatasan akses ketika terjadi pelanggaran',
      'Konfirmasi pengawas untuk menyelesaikan atau mengulang ujian',
    ],
  },
  {
    id: 'attendio',
    index: '03',
    title: 'Attendio',
    tagline: 'Absensi peserta pelatihan',
    category: 'Aplikasi mobile',
    frame: 'phone',
    stack: ['Flutter', 'Firebase', 'Geolocation'],
    tint: '#FFE2CD',
    summary:
      'Absensi peserta pelatihan dengan verifikasi lokasi, pengajuan izin, dan statistik kehadiran.',
    overview:
      'Attendio mempermudah pencatatan dan pemantauan kehadiran peserta pelatihan secara digital. Peserta dapat mendaftar dan masuk, melakukan absensi masuk dan keluar dengan verifikasi lokasi, mengajukan izin, serta memantau riwayat dan statistik kehadiran. Profil dan informasi pelatihan juga dikelola dalam aplikasi.',
    features: [
      'Pendaftaran dan login peserta',
      'Absensi masuk dan keluar dengan verifikasi lokasi',
      'Pengajuan izin',
      'Riwayat dan statistik kehadiran',
      'Pengelolaan profil dan informasi pelatihan',
    ],
  },
  {
    id: 'weblaundry',
    index: '04',
    title: 'Web Laundry',
    tagline: 'Manajemen operasional laundry',
    category: 'Aplikasi web',
    frame: 'browser',
    stack: ['PHP', 'MySQL'],
    tint: '#E6E0FF',
    summary:
      'Aplikasi manajemen laundry untuk pelanggan, pesanan, pembayaran, hingga laporan transaksi.',
    overview:
      'Web Laundry membantu pengelolaan operasional usaha laundry, mulai dari pendataan pelanggan, pengelolaan layanan, pencatatan pesanan, hingga proses pembayaran. Pemilik usaha dapat memantau status cucian, mencetak struk, melihat laporan transaksi, dan mengatur hak akses pengguna sesuai peran.',
    features: [
      'Pendataan pelanggan dan layanan',
      'Pencatatan pesanan dan pembayaran',
      'Pemantauan status cucian',
      'Pencetakan struk',
      'Laporan transaksi',
      'Hak akses pengguna berdasarkan peran',
    ],
  },
]

export const heroStats = [
  { value: '4', label: 'proyek aplikasi web & mobile' },
  { value: '3.73', label: 'IPK S1 Sistem Informasi' },
  { value: '50+', label: 'konten foto & video di BPK' },
] as const

export const techRail = [
  'Flutter',
  'Firebase',
  'PHP',
  'MySQL',
  'JavaScript',
  'REST API',
  'Git',
  'GitHub',
] as const

export type SkillGroupId = 'mobile' | 'web' | 'tools'

export const skillGroups: {
  id: SkillGroupId
  title: string
  items: string[]
  note: string
}[] = [
  {
    id: 'mobile',
    title: 'Mobile',
    items: ['Flutter', 'Firebase'],
    note: 'Notifikasi lokal, pemindai QR, dan verifikasi lokasi diterapkan di proyek.',
  },
  {
    id: 'web',
    title: 'Web',
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'REST API'],
    note: 'Dari tampilan responsif hingga pengelolaan data dan integrasi layanan.',
  },
  {
    id: 'tools',
    title: 'Tools & visual',
    items: ['Git', 'GitHub', 'Adobe Premiere Pro', 'Adobe Illustrator'],
    note: 'Kolaborasi kode, editing video, dan desain grafis.',
  },
]

export const certifications = [
  {
    year: '2019',
    title: 'Desain Grafis',
    issuer: 'PPKPI',
    summary:
      'Membuat desain logo, brosur, banner, dan poster menggunakan Adobe Illustrator.',
  },
  {
    year: '2023',
    title: 'Video Editor',
    issuer: 'PPKD Jakarta Timur',
    summary:
      'Merancang storyboard dan konsep visual untuk konten promosi.',
  },
  {
    year: '2025',
    title: 'Web Programming',
    issuer: 'PPKD Jakarta Pusat',
    summary:
      'Membangun tampilan responsif dengan HTML, CSS, JavaScript, lalu mengolah data dengan PHP, MySQL, dan REST API.',
  },
  {
    year: '2026',
    title: 'Mobile Developer',
    issuer: 'PPKD Jakarta Pusat',
    summary:
      'Mengembangkan aplikasi cross-platform dengan Flutter, REST API, dan Firebase.',
  },
] as const

export const contact = {
  email: 'aryopramudityas99@gmail.com',
  phoneDisplay: '0898-7002-882',
  phoneRaw: '08987002882',
  whatsappUrl: 'https://wa.me/628987002882',
  githubUrl: 'https://github.com/Aryo820',
  githubLabel: 'github.com/Aryo820',
  cvUrl: `${import.meta.env.BASE_URL}CV-Aryo_Putranto_Pramudityas.pdf`,
  cvFileName: 'CV-Aryo_Putranto_Pramudityas.pdf',
} as const
