import type { ReactNode } from 'react'
import {
  BarChart3,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  History,
  House,
  LayoutDashboard,
  Lock,
  LockKeyhole,
  LogOut,
  MapPin,
  Pill,
  Plus,
  ShieldCheck,
  ShoppingBag,
  UserRound,
  Users,
  WashingMachine,
} from 'lucide-react'
import type { ProjectId } from '../data/portfolio'
import { QrPattern } from './QrPattern'

type PhoneTone = 'jagadosis' | 'examseal' | 'attendio'

function PhoneFrame({
  tone,
  children,
}: {
  tone: PhoneTone
  children: ReactNode
}) {
  return (
    <div className={`phone phone--${tone}`} aria-hidden="true">
      <div className="phone__screen">
        <div className="phone__status">
          <span>09:41</span>
          <span className="phone__status-icons">
            <span className="phone__signal">
              <i />
              <i />
              <i />
            </span>
            <span className="phone__battery" />
          </span>
        </div>
        <span className="phone__island" />
        <div className="phone__content">{children}</div>
      </div>
    </div>
  )
}

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div className="browser" aria-hidden="true">
      <div className="browser__bar">
        <span className="browser__dots">
          <i />
          <i />
          <i />
        </span>
        <span className="browser__url">
          <Lock size={8} strokeWidth={2.6} />
          laundry.app/pesanan
        </span>
        <span className="browser__bar-spacer" />
      </div>
      <div className="browser__body">{children}</div>
    </div>
  )
}

function JagaDosisPreview() {
  return (
    <div className="pv pv-jd">
      <div className="jd__top">
        <div>
          <p className="jd__greet">Halo, Rani</p>
          <p className="jd__date">Selasa, 22 Des</p>
        </div>
        <span className="jd__bell">
          <Bell size={13} strokeWidth={2.3} />
        </span>
      </div>

      <div className="jd__card">
        <p className="jd__card-label">Jadwal berikutnya</p>
        <div className="jd__card-row">
          <span className="jd__pill">
            <Pill size={14} strokeWidth={2.4} />
          </span>
          <div className="jd__med">
            <p>Amoxicillin</p>
            <small>500 mg · 1 tablet</small>
          </div>
          <span className="jd__time">19:00</span>
        </div>
        <div className="jd__cta">
          <Check size={11} strokeWidth={3} />
          Tandai sudah diminum
        </div>
      </div>

      <div className="jd__list-head">
        <span>Hari ini</span>
        <span>2 dari 4 selesai</span>
      </div>

      <ul className="jd__list">
        <li>
          <span className="jd__mark jd__mark--done">
            <Check size={10} strokeWidth={3} />
          </span>
          <div className="jd__item">
            <p>Vitamin D</p>
            <small>08:00 · 1 kapsul</small>
          </div>
          <span className="jd__state jd__state--done">Selesai</span>
        </li>
        <li>
          <span className="jd__mark jd__mark--done">
            <Check size={10} strokeWidth={3} />
          </span>
          <div className="jd__item">
            <p>Amoxicillin</p>
            <small>13:00 · 1 tablet</small>
          </div>
          <span className="jd__state jd__state--done">Selesai</span>
        </li>
        <li>
          <span className="jd__mark jd__mark--next">
            <Clock size={10} strokeWidth={2.8} />
          </span>
          <div className="jd__item">
            <p>Amoxicillin</p>
            <small>19:00 · 1 tablet</small>
          </div>
          <span className="jd__state jd__state--next">Nanti</span>
        </li>
        <li>
          <span className="jd__mark jd__mark--next">
            <Clock size={10} strokeWidth={2.8} />
          </span>
          <div className="jd__item">
            <p>Vitamin D</p>
            <small>20:00 · 1 kapsul</small>
          </div>
          <span className="jd__state jd__state--next">Nanti</span>
        </li>
      </ul>

      <div className="jd__nav">
        <span className="is-active">
          <House size={13} strokeWidth={2.3} />
          <small>Beranda</small>
        </span>
        <span>
          <CalendarDays size={13} strokeWidth={2.3} />
          <small>Jadwal</small>
        </span>
        <span>
          <History size={13} strokeWidth={2.3} />
          <small>Riwayat</small>
        </span>
        <span>
          <UserRound size={13} strokeWidth={2.3} />
          <small>Profil</small>
        </span>
      </div>
    </div>
  )
}

function ExamSealPreview() {
  return (
    <div className="pv pv-es">
      <div className="es__brand">
        <span className="es__logo">
          <ShieldCheck size={13} strokeWidth={2.4} />
        </span>
        <span className="es__name">ExamSeal</span>
        <span className="es__role">Mode guru</span>
      </div>

      <div className="es__head">
        <p className="es__title">Sesi Ujian</p>
        <p className="es__sub">Matematika · Kelas XI IPA 2</p>
      </div>

      <div className="es__qr-card">
        <QrPattern className="es__qr" />
        <div className="es__qr-info">
          <p className="es__qr-title">Pindai QR untuk bergabung</p>
          <p className="es__qr-sub">Bagikan akses ke peserta ujian.</p>
          <span className="es__code">MTH-11A</span>
        </div>
      </div>

      <div className="es__stats">
        <div>
          <span>Peserta</span>
          <strong>28</strong>
        </div>
        <div>
          <span>Pelanggaran</span>
          <strong>0</strong>
        </div>
      </div>

      <div className="es__notice">
        <LockKeyhole size={13} strokeWidth={2.3} />
        <div>
          <p>Pengawasan aktif</p>
          <small>Akses dibatasi saat pelanggaran.</small>
        </div>
      </div>

      <div className="es__activity">
        <span className="es__activity-icon">
          <UserRound size={11} strokeWidth={2.5} />
        </span>
        <div className="es__activity-copy">
          <p>Peserta bergabung</p>
          <small>Rani · 09:38</small>
        </div>
        <span className="es__activity-tag">Tercatat</span>
      </div>

      <div className="es__live">
        <span className="es__live-dot" />
        Sesi berlangsung
      </div>
    </div>
  )
}

function AttendioPreview() {
  return (
    <div className="pv pv-at">
      <div className="at__top">
        <span className="at__brand">
          <MapPin size={12} strokeWidth={2.5} />
          Attendio
        </span>
        <span className="at__role">Peserta</span>
      </div>

      <div className="at__head">
        <p className="at__title">Absensi Pelatihan</p>
        <p className="at__sub">Sesi 3 · Ruang A</p>
      </div>

      <div className="at__map">
        <svg
          className="at__map-art"
          viewBox="0 0 192 130"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <rect width="192" height="130" fill="#e7efe2" />
          <path
            d="M-8 34C30 24 56 46 96 36S164 16 200 28"
            stroke="#ffffff"
            strokeWidth="10"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M36 -8C48 32 26 74 48 140"
            stroke="#ffffff"
            strokeWidth="8"
            fill="none"
          />
          <path
            d="M128 -8C118 34 148 74 136 140"
            stroke="#ffffff"
            strokeWidth="7"
            fill="none"
          />
          <path
            d="M-8 102C42 94 104 112 200 88"
            stroke="#ffffff"
            strokeWidth="9"
            fill="none"
          />
          <rect x="140" y="50" width="46" height="30" rx="8" fill="#cfe4c2" />
          <rect x="54" y="58" width="46" height="30" rx="7" fill="#f7ead6" />
          <rect x="58" y="14" width="42" height="16" rx="5" fill="#dbe4f7" />
          <rect x="142" y="8" width="34" height="12" rx="4" fill="#f3e3d3" />
          <rect x="12" y="114" width="28" height="10" rx="4" fill="#d6e3cf" />
          <rect x="80" y="112" width="40" height="14" rx="5" fill="#dbe4f7" />
        </svg>
        <span className="at__verified">
          <CheckCircle2 size={10} strokeWidth={2.6} />
          Lokasi terverifikasi
        </span>
        <span className="at__pulse" />
        <span className="at__pin">
          <MapPin size={15} strokeWidth={2.4} />
        </span>
      </div>

      <div className="at__times">
        <div className="at__time">
          <span>Masuk</span>
          <strong>08:02</strong>
        </div>
        <div className="at__time">
          <span>Keluar</span>
          <strong className="is-pending">--:--</strong>
        </div>
      </div>

      <div className="at__btn">
        <LogOut size={11} strokeWidth={2.5} />
        Absen keluar
      </div>

      <div className="at__progress">
        <div className="at__progress-head">
          <span>Kehadiran</span>
          <strong>92%</strong>
        </div>
        <div className="at__bar">
          <span />
        </div>
      </div>
    </div>
  )
}

function WebLaundryPreview() {
  return (
    <div className="wl">
      <aside className="wl__side">
        <span className="wl__logo">
          <WashingMachine size={14} strokeWidth={2.3} />
        </span>
        <span className="wl__nav-icon is-active">
          <LayoutDashboard size={13} strokeWidth={2.3} />
        </span>
        <span className="wl__nav-icon">
          <ShoppingBag size={13} strokeWidth={2.3} />
        </span>
        <span className="wl__nav-icon">
          <Users size={13} strokeWidth={2.3} />
        </span>
        <span className="wl__nav-icon">
          <BarChart3 size={13} strokeWidth={2.3} />
        </span>
        <span className="wl__avatar">A</span>
      </aside>

      <div className="wl__main">
        <div className="wl__head">
          <div>
            <p className="wl__eyebrow">Selasa, 22 Des</p>
            <p className="wl__title">Pesanan</p>
          </div>
          <span className="wl__add">
            <Plus size={10} strokeWidth={2.8} />
            Pesanan baru
          </span>
        </div>

        <div className="wl__stats">
          <div>
            <span>Hari ini</span>
            <strong>24</strong>
          </div>
          <div>
            <span>Diproses</span>
            <strong>9</strong>
          </div>
          <div>
            <span>Siap diambil</span>
            <strong>8</strong>
          </div>
        </div>

        <div className="wl__table">
          <div className="wl__row wl__row--head">
            <span>Kode</span>
            <span>Pelanggan</span>
            <span className="wl__col-service">Layanan</span>
            <span>Status</span>
          </div>
          <div className="wl__row">
            <span className="wl__code">#024</span>
            <span>Rani P.</span>
            <span className="wl__col-service">Cuci setrika</span>
            <span className="wl__chip wl__chip--blue">Diproses</span>
          </div>
          <div className="wl__row">
            <span className="wl__code">#023</span>
            <span>Budi S.</span>
            <span className="wl__col-service">Cuci kering</span>
            <span className="wl__chip wl__chip--lime">Siap diambil</span>
          </div>
          <div className="wl__row">
            <span className="wl__code">#022</span>
            <span>Dewi K.</span>
            <span className="wl__col-service">Setrika</span>
            <span className="wl__chip wl__chip--green">Selesai</span>
          </div>
          <div className="wl__row">
            <span className="wl__code">#021</span>
            <span>Andi M.</span>
            <span className="wl__col-service">Cuci setrika</span>
            <span className="wl__chip wl__chip--blue">Diproses</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function WorkbenchPreview({ id }: { id: ProjectId }) {
  if (id === 'weblaundry') {
    return (
      <BrowserFrame>
        <WebLaundryPreview />
      </BrowserFrame>
    )
  }

  return (
    <PhoneFrame tone={id}>
      {id === 'jagadosis' && <JagaDosisPreview />}
      {id === 'examseal' && <ExamSealPreview />}
      {id === 'attendio' && <AttendioPreview />}
    </PhoneFrame>
  )
}
