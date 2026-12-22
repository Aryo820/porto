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

const phoneClass =
  'relative h-[456px] w-[236px] shrink-0 rounded-[42px] bg-[#0d1d18] p-[9px] font-body text-[11px] leading-[1.35] text-ink shadow-[0_18px_36px_rgba(3,10,40,0.28)] max-[600px]:h-[438px] max-[600px]:w-[224px] max-[600px]:rounded-[39px] max-[600px]:p-2'

const phoneScreenTone: Record<PhoneTone, string> = {
  jagadosis: 'bg-[#f1f5ff]',
  examseal: 'bg-[#f3f7e8]',
  attendio: 'bg-[#f8f6f1]',
}

const phoneScreenClass =
  'relative flex h-full w-full flex-col overflow-hidden rounded-[34px] max-[600px]:rounded-[32px]'

function PhoneFrame({
  tone,
  children,
}: {
  tone: PhoneTone
  children: ReactNode
}) {
  return (
    <div className={phoneClass} aria-hidden="true">
      <div className={`${phoneScreenClass} ${phoneScreenTone[tone]}`}>
        <div className="flex h-[30px] shrink-0 items-center justify-between px-[19px] pt-[9px] text-[9px] leading-none font-extrabold tracking-[0.01em]">
          <span>09:41</span>
          <span className="flex items-center gap-1">
            <span className="inline-flex h-2 items-end gap-[1.5px]">
              <i className="block h-1 w-[2.5px] rounded-[1px] bg-current" />
              <i className="block h-[6px] w-[2.5px] rounded-[1px] bg-current" />
              <i className="block h-2 w-[2.5px] rounded-[1px] bg-current" />
            </span>
            <span className="relative h-2 w-[15px] rounded-[2.5px] border-[1.3px] border-current before:absolute before:inset-[1.2px] before:rounded-[1px] before:bg-current before:content-[''] after:absolute after:top-[1.5px] after:right-[-3.1px] after:h-[3.5px] after:w-[1.8px] after:rounded-r-[1px] after:bg-current after:content-['']" />
          </span>
        </div>
        <span className="absolute top-2 left-1/2 z-[3] -ml-[34px] h-[17px] w-[68px] rounded-pill bg-[#0d1d18]" />
        <div className="flex min-h-0 flex-1 flex-col">{children}</div>
      </div>
    </div>
  )
}

function BrowserFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="w-full max-w-[430px] shrink-0 overflow-hidden rounded-[20px] border border-[rgba(14,31,26,0.1)] bg-white font-body leading-[1.35] text-ink shadow-[0_18px_36px_rgba(3,12,42,0.26)] max-[600px]:max-w-full"
      aria-hidden="true"
    >
      <div className="flex h-[34px] items-center gap-[10px] border-b border-[rgba(14,31,26,0.07)] bg-[#f1f2f6] px-3">
        <span className="flex shrink-0 gap-[5px]">
          <i className="size-2 rounded-circle bg-[#ff8c75]" />
          <i className="size-2 rounded-circle bg-[#ffd166]" />
          <i className="size-2 rounded-circle bg-[#7ed6a5]" />
        </span>
        <span className="mx-auto inline-flex h-5 items-center gap-1 rounded-[6px] border border-[rgba(14,31,26,0.06)] bg-white px-5 font-mono text-[8px] leading-none font-medium whitespace-nowrap text-ink-mute">
          <Lock size={8} strokeWidth={2.6} />
          laundry.app/pesanan
        </span>
        <span className="w-[34px] shrink-0" />
      </div>
      <div>{children}</div>
    </div>
  )
}

const jdMarkTone = {
  done: 'bg-[#dff3e6] text-[#1a7f4e]',
  next: 'bg-cobalt-soft text-cobalt',
} as const

const jdStateTone = {
  done: 'bg-[#e8f6ed] text-[#1a7f4e]',
  next: 'bg-lime text-ink',
} as const

function JagaDosisPreview() {
  return (
    <div className="flex min-h-0 flex-1 flex-col px-[13px] pt-[2px] pb-[10px]">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-display text-[14px] leading-[1.15] font-bold tracking-[-0.02em] text-ink">
            Halo, Rani
          </p>
          <p className="mt-[2px] text-[9px] leading-[1.25] font-medium text-ink-mute">
            Selasa, 22 Des
          </p>
        </div>
        <span className="inline-flex size-7 items-center justify-center rounded-circle bg-white text-cobalt">
          <Bell size={13} strokeWidth={2.3} />
        </span>
      </div>

      <div className="mt-[9px] rounded-[19px] bg-cobalt px-[10px] py-[9px] text-white">
        <p className="text-[8.5px] leading-[1.2] font-semibold text-[rgba(255,255,255,0.8)]">
          Jadwal berikutnya
        </p>
        <div className="mt-[6px] flex items-center gap-2">
          <span className="inline-flex size-[29px] shrink-0 items-center justify-center rounded-[9px] bg-lime text-ink">
            <Pill size={14} strokeWidth={2.4} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[11.5px] leading-[1.2] font-bold text-white">
              Amoxicillin
            </p>
            <small className="mt-[2px] block text-[8.5px] leading-[1.2] font-medium text-[#dbe2ff]">
              500 mg · 1 tablet
            </small>
          </div>
          <span className="font-display text-[16px] leading-none font-bold tracking-[-0.02em] text-white">
            19:00
          </span>
        </div>
        <div className="mt-2 flex h-[27px] items-center justify-center gap-[5px] rounded-[10px] bg-lime text-[9px] leading-none font-extrabold text-ink">
          <Check size={11} strokeWidth={3} />
          Tandai sudah diminum
        </div>
      </div>

      <div className="mt-[9px] flex items-center justify-between text-[9.5px] leading-[1.3] font-bold text-ink">
        <span>Hari ini</span>
        <span className="text-[8.5px] font-medium text-ink-mute">
          2 dari 4 selesai
        </span>
      </div>

      <ul className="mt-[6px] flex flex-col gap-1">
        {[
          { name: 'Vitamin D', note: '08:00 · 1 kapsul', state: 'done' },
          { name: 'Amoxicillin', note: '13:00 · 1 tablet', state: 'done' },
          { name: 'Amoxicillin', note: '19:00 · 1 tablet', state: 'next' },
          { name: 'Vitamin D', note: '20:00 · 1 kapsul', state: 'next' },
        ].map((item) => (
          <li
            key={item.note}
            className="flex min-h-[38px] items-center gap-[7px] rounded-[12px] border border-[rgba(14,31,26,0.06)] bg-white px-[7px] py-1"
          >
            <span
              className={`inline-flex size-[21px] shrink-0 items-center justify-center rounded-circle ${
                jdMarkTone[item.state as 'done' | 'next']
              }`}
            >
              {item.state === 'done' ? (
                <Check size={10} strokeWidth={3} />
              ) : (
                <Clock size={10} strokeWidth={2.8} />
              )}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[9.5px] leading-[1.2] font-bold text-ink">
                {item.name}
              </p>
              <small className="mt-px block text-[8px] leading-[1.2] font-medium text-ink-mute">
                {item.note}
              </small>
            </div>
            <span
              className={`shrink-0 rounded-pill px-[6px] py-[3px] text-[7.5px] leading-[1.2] font-extrabold ${
                jdStateTone[item.state as 'done' | 'next']
              }`}
            >
              {item.state === 'done' ? 'Selesai' : 'Nanti'}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto grid grid-cols-4 items-center rounded-[14px] border border-[rgba(14,31,26,0.06)] bg-white px-1 pt-[5px] pb-1">
        <span className="flex flex-col items-center gap-[2px] text-cobalt">
          <House size={13} strokeWidth={2.3} />
          <small className="text-[7.5px] leading-[1.1] font-semibold">
            Beranda
          </small>
        </span>
        <span className="flex flex-col items-center gap-[2px] text-[#84918b]">
          <CalendarDays size={13} strokeWidth={2.3} />
          <small className="text-[7.5px] leading-[1.1] font-semibold">
            Jadwal
          </small>
        </span>
        <span className="flex flex-col items-center gap-[2px] text-[#84918b]">
          <History size={13} strokeWidth={2.3} />
          <small className="text-[7.5px] leading-[1.1] font-semibold">
            Riwayat
          </small>
        </span>
        <span className="flex flex-col items-center gap-[2px] text-[#84918b]">
          <UserRound size={13} strokeWidth={2.3} />
          <small className="text-[7.5px] leading-[1.1] font-semibold">
            Profil
          </small>
        </span>
      </div>
    </div>
  )
}

function ExamSealPreview() {
  return (
    <div className="flex min-h-0 flex-1 flex-col px-[13px] pt-[2px] pb-[10px]">
      <div className="flex items-center gap-[6px]">
        <span className="inline-flex size-6 items-center justify-center rounded-[8px] bg-cobalt text-lime">
          <ShieldCheck size={13} strokeWidth={2.4} />
        </span>
        <span className="font-display text-[12px] leading-none font-bold tracking-[-0.02em] text-ink">
          ExamSeal
        </span>
        <span className="ml-auto rounded-pill border border-[rgba(14,31,26,0.08)] bg-white px-[7px] py-[3px] text-[8px] leading-[1.2] font-bold text-ink-soft">
          Mode guru
        </span>
      </div>

      <div className="mt-[9px]">
        <p className="font-display text-[17px] leading-[1.1] font-bold tracking-[-0.025em] text-ink">
          Sesi Ujian
        </p>
        <p className="mt-[2px] text-[9px] leading-[1.3] font-medium text-ink-mute">
          Matematika · Kelas XI IPA 2
        </p>
      </div>

      <div className="mt-[10px] flex items-center gap-[9px] rounded-[18px] border border-[rgba(14,31,26,0.07)] bg-white p-[10px]">
        <QrPattern className="size-[94px] shrink-0 rounded-[9px] border border-[rgba(14,31,26,0.08)]" />
        <div className="min-w-0 flex-1">
          <p className="text-[9.5px] leading-[1.3] font-extrabold text-ink">
            Pindai QR untuk bergabung
          </p>
          <p className="mt-[3px] text-[7.8px] leading-[1.35] text-ink-mute">
            Bagikan akses ke peserta ujian.
          </p>
          <span className="mt-[6px] inline-flex rounded-[6px] bg-ink px-[6px] py-[3px] font-mono text-[8px] leading-[1.2] font-semibold tracking-[0.04em] text-lime">
            MTH-11A
          </span>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-[6px]">
        <div className="rounded-[12px] border border-[rgba(14,31,26,0.06)] bg-white px-[9px] py-[7px]">
          <span className="block text-[8px] leading-[1.2] font-semibold text-ink-mute">
            Peserta
          </span>
          <strong className="mt-[2px] block font-display text-[15px] leading-none font-bold tracking-[-0.02em] text-ink">
            28
          </strong>
        </div>
        <div className="rounded-[12px] border border-[rgba(14,31,26,0.06)] bg-white px-[9px] py-[7px]">
          <span className="block text-[8px] leading-[1.2] font-semibold text-ink-mute">
            Pelanggaran
          </span>
          <strong className="mt-[2px] block font-display text-[15px] leading-none font-bold tracking-[-0.02em] text-ink">
            0
          </strong>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-2 rounded-[13px] bg-ink px-[10px] py-2 text-white">
        <LockKeyhole
          className="shrink-0 text-lime"
          size={13}
          strokeWidth={2.3}
        />
        <div>
          <p className="text-[9px] leading-[1.25] font-bold text-white">
            Pengawasan aktif
          </p>
          <small className="mt-px block text-[7.8px] leading-[1.3] text-on-dark-soft">
            Akses dibatasi saat pelanggaran.
          </small>
        </div>
      </div>

      <div className="mt-2 flex items-center gap-[7px] rounded-[12px] border border-[rgba(14,31,26,0.06)] bg-white px-2 py-[6px]">
        <span className="inline-flex size-[22px] shrink-0 items-center justify-center rounded-circle bg-cobalt-soft text-cobalt">
          <UserRound size={11} strokeWidth={2.5} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[8.8px] leading-[1.25] font-bold text-ink">
            Peserta bergabung
          </p>
          <small className="mt-px block text-[7.6px] leading-[1.25] text-ink-mute">
            Rani · 09:38
          </small>
        </div>
        <span className="shrink-0 text-[7.5px] leading-[1.2] font-extrabold text-[#1a7f4e]">
          Tercatat
        </span>
      </div>

      <div className="mt-auto flex h-[29px] items-center justify-center gap-[5px] rounded-[10px] bg-lime text-[8.8px] leading-none font-extrabold text-ink">
        <span className="size-[5px] rounded-circle bg-ink" />
        Sesi berlangsung
      </div>
    </div>
  )
}

function AttendioPreview() {
  return (
    <div className="flex min-h-0 flex-1 flex-col px-[13px] pt-[2px] pb-[10px]">
      <div className="flex items-center">
        <span className="inline-flex items-center gap-[5px] font-display text-[12px] leading-none font-bold tracking-[-0.02em] text-ink">
          <MapPin className="text-cobalt" size={12} strokeWidth={2.5} />
          Attendio
        </span>
        <span className="ml-auto rounded-pill border border-[rgba(14,31,26,0.08)] bg-white px-[7px] py-[3px] text-[8px] leading-[1.2] font-bold text-ink-soft">
          Peserta
        </span>
      </div>

      <div className="mt-2">
        <p className="font-display text-[15px] leading-[1.15] font-bold tracking-[-0.025em] text-ink">
          Absensi Pelatihan
        </p>
        <p className="mt-[2px] text-[8.8px] leading-[1.3] font-medium text-ink-mute">
          Sesi 3 · Ruang A
        </p>
      </div>

      <div className="relative mt-[9px] h-[148px] overflow-hidden rounded-[17px] border-2 border-white">
        <svg
          className="size-full"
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
        <span className="absolute top-[7px] left-[7px] inline-flex items-center gap-[3px] rounded-pill bg-[rgba(255,255,255,0.96)] px-[7px] py-1 text-[7.8px] leading-[1.2] font-extrabold text-ink">
          <CheckCircle2
            className="text-[#1c8a55]"
            size={10}
            strokeWidth={2.6}
          />
          Lokasi terverifikasi
        </span>
        <span className="absolute top-[52%] left-1/2 -mt-[29px] -ml-[29px] size-[58px] rounded-circle border border-[rgba(31,59,224,0.32)] bg-[rgba(31,59,224,0.13)]" />
        <span className="absolute top-[52%] left-1/2 -mt-[17px] -ml-[17px] inline-flex size-[34px] items-center justify-center rounded-circle border-[2.5px] border-white bg-cobalt text-white">
          <MapPin size={15} strokeWidth={2.4} />
        </span>
      </div>

      <div className="mt-[9px] grid grid-cols-2 rounded-[14px] border border-[rgba(14,31,26,0.06)] bg-white px-[11px] py-2">
        <div>
          <span className="block text-[8px] leading-[1.2] font-semibold text-ink-mute">
            Masuk
          </span>
          <strong className="mt-[2px] block font-display text-[17px] leading-none font-bold tracking-[-0.02em] text-ink">
            08:02
          </strong>
        </div>
        <div className="border-l border-line pl-3">
          <span className="block text-[8px] leading-[1.2] font-semibold text-ink-mute">
            Keluar
          </span>
          <strong className="mt-[2px] block font-display text-[17px] leading-none font-bold tracking-[-0.02em] text-[#94a19c]">
            --:--
          </strong>
        </div>
      </div>

      <div className="mt-[10px] flex h-8 items-center justify-center gap-[5px] rounded-[11px] bg-cobalt text-[9px] leading-none font-extrabold text-white">
        <LogOut size={11} strokeWidth={2.5} />
        Absen keluar
      </div>

      <div className="mt-[10px] rounded-[13px] border border-[rgba(14,31,26,0.06)] bg-white px-[10px] py-2">
        <div className="flex items-center justify-between text-[8.5px] leading-[1.2] font-bold text-ink-soft">
          <span>Kehadiran</span>
          <strong className="text-[9px] text-cobalt">92%</strong>
        </div>
        <div className="mt-[6px] h-[5px] overflow-hidden rounded-pill bg-[#e9eee6]">
          <span className="block h-full w-[92%] rounded-[inherit] bg-cobalt" />
        </div>
      </div>
    </div>
  )
}

const wlSpanBase = 'min-w-0 overflow-hidden text-ellipsis'
const wlColService = `${wlSpanBase} max-[600px]:hidden`

const wlRowBase =
  'grid grid-cols-[38px_minmax(0,1.05fr)_minmax(0,1.2fr)_84px] items-center gap-[6px] border-b border-[rgba(14,31,26,0.06)] px-[9px] last:border-b-0 max-[600px]:grid-cols-[34px_minmax(0,1fr)_auto] max-[600px]:gap-[5px] max-[600px]:px-2 max-[600px]:py-[6px]'
const wlRow = `${wlRowBase} py-[6px] text-[9px] leading-[1.3] font-semibold whitespace-nowrap text-ink`
const wlHeadRow = `${wlRowBase} bg-[#fafbfd] py-[5px] text-[7.8px] leading-[1.3] font-semibold whitespace-nowrap text-ink-mute`

const wlChipBase =
  'inline-flex min-w-0 items-center justify-self-start rounded-pill px-[6px] py-[3px] text-[7.6px] leading-[1.2] font-extrabold text-ellipsis'
const wlChipTone = {
  blue: 'bg-cobalt-soft text-cobalt',
  lime: 'bg-lime text-ink',
  green: 'bg-[#dff3e6] text-[#1a7f4e]',
} as const

function WebLaundryPreview() {
  return (
    <div className="flex bg-[#f5f6fa]">
      <aside className="flex w-[42px] shrink-0 flex-col items-center gap-2 bg-ink pt-[11px] pb-[10px] max-[600px]:w-[38px]">
        <span className="mb-[3px] inline-flex size-[25px] items-center justify-center rounded-[8px] bg-lime text-ink">
          <WashingMachine size={14} strokeWidth={2.3} />
        </span>
        <span className="inline-flex size-[25px] items-center justify-center rounded-[8px] bg-[rgba(255,255,255,0.13)] text-lime">
          <LayoutDashboard size={13} strokeWidth={2.3} />
        </span>
        <span className="inline-flex size-[25px] items-center justify-center rounded-[8px] text-[rgba(255,255,255,0.52)]">
          <ShoppingBag size={13} strokeWidth={2.3} />
        </span>
        <span className="inline-flex size-[25px] items-center justify-center rounded-[8px] text-[rgba(255,255,255,0.52)]">
          <Users size={13} strokeWidth={2.3} />
        </span>
        <span className="inline-flex size-[25px] items-center justify-center rounded-[8px] text-[rgba(255,255,255,0.52)]">
          <BarChart3 size={13} strokeWidth={2.3} />
        </span>
        <span className="mt-auto inline-flex size-[22px] items-center justify-center rounded-circle bg-cobalt-soft text-[9px] font-extrabold text-cobalt">
          A
        </span>
      </aside>

      <div className="min-w-0 flex-1 px-[13px] pt-3 pb-[13px]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[8px] leading-[1.3] font-medium text-ink-mute">
              Selasa, 22 Des
            </p>
            <p className="font-display text-[16px] leading-[1.1] font-bold tracking-[-0.025em] text-ink">
              Pesanan
            </p>
          </div>
          <span className="inline-flex items-center gap-[3px] rounded-[8px] bg-cobalt px-2 py-[6px] text-[8px] leading-none font-bold whitespace-nowrap text-white max-[360px]:p-[6px]">
            <Plus size={10} strokeWidth={2.8} />
            Pesanan baru
          </span>
        </div>

        <div className="mt-2 grid grid-cols-3 gap-[6px]">
          <div className="rounded-[10px] border border-[rgba(14,31,26,0.06)] bg-white px-2 py-[7px]">
            <span className="block text-[7.6px] leading-[1.25] font-semibold whitespace-nowrap text-ink-mute">
              Hari ini
            </span>
            <strong className="mt-[2px] block font-display text-[15px] leading-none font-bold tracking-[-0.02em] text-cobalt">
              24
            </strong>
          </div>
          <div className="rounded-[10px] border border-[rgba(14,31,26,0.06)] bg-white px-2 py-[7px]">
            <span className="block text-[7.6px] leading-[1.25] font-semibold whitespace-nowrap text-ink-mute">
              Diproses
            </span>
            <strong className="mt-[2px] block font-display text-[15px] leading-none font-bold tracking-[-0.02em] text-ink">
              9
            </strong>
          </div>
          <div className="rounded-[10px] border border-[rgba(14,31,26,0.06)] bg-white px-2 py-[7px]">
            <span className="block text-[7.6px] leading-[1.25] font-semibold whitespace-nowrap text-ink-mute">
              Siap diambil
            </span>
            <strong className="mt-[2px] block font-display text-[15px] leading-none font-bold tracking-[-0.02em] text-ink">
              8
            </strong>
          </div>
        </div>

        <div className="mt-2 overflow-hidden rounded-[11px] border border-[rgba(14,31,26,0.07)] bg-white">
          <div className={wlHeadRow}>
            <span className={wlSpanBase}>Kode</span>
            <span className={wlSpanBase}>Pelanggan</span>
            <span className={wlColService}>Layanan</span>
            <span className={wlSpanBase}>Status</span>
          </div>
          <div className={wlRow}>
            <span className={`${wlSpanBase} font-mono text-[8px] font-semibold text-cobalt`}>
              #024
            </span>
            <span className={wlSpanBase}>Rani P.</span>
            <span className={wlColService}>Cuci setrika</span>
            <span className={`${wlChipBase} ${wlChipTone.blue}`}>Diproses</span>
          </div>
          <div className={wlRow}>
            <span className={`${wlSpanBase} font-mono text-[8px] font-semibold text-cobalt`}>
              #023
            </span>
            <span className={wlSpanBase}>Budi S.</span>
            <span className={wlColService}>Cuci kering</span>
            <span className={`${wlChipBase} ${wlChipTone.lime}`}>Siap diambil</span>
          </div>
          <div className={wlRow}>
            <span className={`${wlSpanBase} font-mono text-[8px] font-semibold text-cobalt`}>
              #022
            </span>
            <span className={wlSpanBase}>Dewi K.</span>
            <span className={wlColService}>Setrika</span>
            <span className={`${wlChipBase} ${wlChipTone.green}`}>Selesai</span>
          </div>
          <div className={wlRow}>
            <span className={`${wlSpanBase} font-mono text-[8px] font-semibold text-cobalt`}>
              #021
            </span>
            <span className={wlSpanBase}>Andi M.</span>
            <span className={wlColService}>Cuci setrika</span>
            <span className={`${wlChipBase} ${wlChipTone.blue}`}>Diproses</span>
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

