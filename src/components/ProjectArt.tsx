import type { ProjectId } from '../data/portfolio'
import { QrCells } from './QrPattern'

const svgProps = {
  className:
    'block h-full w-full font-body [transition:translate_0.5s_var(--ease-snap),scale_0.5s_var(--ease-snap)] group-hover:-translate-y-1 group-hover:scale-[1.025]',
  viewBox: '0 0 420 260',
  'aria-hidden': true,
  focusable: false,
} as const

function JagaDosisArt() {
  return (
    <svg {...svgProps}>
      <circle cx="330" cy="62" r="88" fill="rgba(255,255,255,0.4)" />
      <path
        d="M28 82c34-36 76-44 116-26"
        fill="none"
        stroke="#1F3BE0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
        opacity="0.5"
      />
      <path
        d="M278 168c30-6 66-44 78-84"
        fill="none"
        stroke="#1F3BE0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
        opacity="0.42"
      />

      <g transform="rotate(-24 92 140)">
        <ellipse cx="94" cy="166" rx="56" ry="10" fill="rgba(14,31,26,0.12)" />
        <path
          d="M92 122H54a18 18 0 0 0 0 36h38Z"
          fill="#FFFFFF"
        />
        <path
          d="M92 122h38a18 18 0 0 1 0 36H92Z"
          fill="#1F3BE0"
        />
        <rect
          x="36"
          y="122"
          width="112"
          height="36"
          rx="18"
          fill="none"
          stroke="rgba(14,31,26,0.14)"
          strokeWidth="1.5"
        />
        <path
          d="M92 124v32"
          stroke="rgba(14,31,26,0.1)"
          strokeWidth="1.5"
        />
        <path
          d="M54 131h24"
          stroke="#C7D3FF"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M110 149h18"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      <g transform="rotate(6 210 132)">
        <rect
          x="155"
          y="33"
          width="128"
          height="242"
          rx="29"
          fill="rgba(14,31,26,0.16)"
        />
        <rect x="148" y="24" width="128" height="242" rx="29" fill="#0E1F1A" />
        <rect x="154" y="30" width="116" height="230" rx="24" fill="#F4F8FF" />
        <rect x="192" y="36" width="40" height="9" rx="4.5" fill="#0E1F1A" />

        <text
          x="163"
          y="67"
          fill="#0E1F1A"
          fontFamily="var(--font-display)"
          fontSize="11"
          fontWeight="800"
          letterSpacing="-0.02em"
        >
          Halo, Rani
        </text>
        <rect x="163" y="72" width="38" height="3.5" rx="1.75" fill="#A3AEC3" />
        <circle cx="251" cy="62" r="9.5" fill="#FFFFFF" />
        <circle cx="251" cy="62" r="2.6" fill="#1F3BE0" />

        <rect x="163" y="82" width="98" height="64" rx="14" fill="#1F3BE0" />
        <text x="172" y="95" fill="#D7E0FF" fontSize="5.8" fontWeight="600">
          Jadwal berikutnya
        </text>
        <rect x="171" y="103" width="12" height="26" rx="6" fill="#D8F36A" />
        <path
          d="M177 108v16"
          stroke="#0E1F1A"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeDasharray="2 2"
        />
        <text x="188" y="112" fill="#FFFFFF" fontSize="8.2" fontWeight="800">
          Amoxicillin
        </text>
        <text x="188" y="121" fill="#D7E0FF" fontSize="5.4" fontWeight="500">
          500 mg · 1 tablet
        </text>
        <text
          x="252"
          y="112"
          textAnchor="end"
          fill="#FFFFFF"
          fontFamily="var(--font-display)"
          fontSize="9.5"
          fontWeight="800"
        >
          19:00
        </text>
        <rect x="171" y="130" width="82" height="11" rx="5.5" fill="#D8F36A" />
        <path
          d="m182 135.2 2 2 3.2-3.4"
          fill="none"
          stroke="#0E1F1A"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="215" y="139.1" textAnchor="middle" fill="#0E1F1A" fontSize="5.4" fontWeight="800">
          Tandai diminum
        </text>

        <text x="163" y="160" fill="#0E1F1A" fontSize="7" fontWeight="800">
          Hari ini
        </text>
        <text x="261" y="160" textAnchor="end" fill="#53645D" fontSize="5.8" fontWeight="500">
          2 dari 4 selesai
        </text>

        <rect
          x="163"
          y="166"
          width="98"
          height="23"
          rx="9"
          fill="#FFFFFF"
          stroke="rgba(14,31,26,0.07)"
        />
        <circle cx="173" cy="177.5" r="6" fill="#DDF3E6" />
        <path
          d="m170.4 177.6 1.8 1.8 3.2-3.4"
          fill="none"
          stroke="#1A7F4E"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="184" y="176" fill="#0E1F1A" fontSize="6.8" fontWeight="800">
          Vitamin D
        </text>
        <text x="184" y="184" fill="#53645D" fontSize="5.2" fontWeight="500">
          08:00 · 1 kapsul
        </text>
        <rect x="230" y="172" width="25" height="11" rx="5.5" fill="#E6F6EC" />
        <text x="242.5" y="179.4" textAnchor="middle" fill="#1A7F4E" fontSize="4.6" fontWeight="800">
          Selesai
        </text>

        <rect
          x="163"
          y="192"
          width="98"
          height="23"
          rx="9"
          fill="#FFFFFF"
          stroke="rgba(14,31,26,0.07)"
        />
        <circle cx="173" cy="203.5" r="6" fill="#DDF3E6" />
        <path
          d="m170.4 203.6 1.8 1.8 3.2-3.4"
          fill="none"
          stroke="#1A7F4E"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="184" y="202" fill="#0E1F1A" fontSize="6.8" fontWeight="800">
          Amoxicillin
        </text>
        <text x="184" y="210" fill="#53645D" fontSize="5.2" fontWeight="500">
          13:00 · 1 tablet
        </text>
        <rect x="230" y="198" width="25" height="11" rx="5.5" fill="#E6F6EC" />
        <text x="242.5" y="205.4" textAnchor="middle" fill="#1A7F4E" fontSize="4.6" fontWeight="800">
          Selesai
        </text>

        <rect
          x="159"
          y="222"
          width="106"
          height="25"
          rx="12.5"
          fill="#FFFFFF"
          stroke="rgba(14,31,26,0.07)"
        />
        <path
          d="M172 232.5 177 228l5 4.5M172 232.5v4h10v-4"
          fill="none"
          stroke="#1F3BE0"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="198" y="229" width="9" height="9" rx="2.5" fill="none" stroke="#84918B" strokeWidth="1.4" />
        <path d="M198 232h9" stroke="#84918B" strokeWidth="1.2" />
        <circle cx="224" cy="233.5" r="4" fill="none" stroke="#84918B" strokeWidth="1.4" />
        <path d="M224 231.5v2.4l1.6 1" fill="none" stroke="#84918B" strokeWidth="1.2" strokeLinecap="round" />
        <circle cx="248" cy="230.5" r="2.4" fill="none" stroke="#84918B" strokeWidth="1.4" />
        <path d="M243.5 238c.6-2.7 2.3-4 4.5-4s3.9 1.3 4.5 4" fill="none" stroke="#84918B" strokeWidth="1.4" strokeLinecap="round" />
      </g>

      <circle cx="324" cy="72" r="37" fill="rgba(14,31,26,0.1)" />
      <circle cx="321" cy="68" r="34" fill="#FFFFFF" />
      <circle cx="321" cy="68" r="27" fill="#D8F36A" />
      <circle cx="321" cy="68" r="22" fill="none" stroke="rgba(14,31,26,0.16)" strokeWidth="1" strokeDasharray="1 5" />
      <path
        d="M321 53v4M321 79v4M306 68h4M332 68h4"
        stroke="#0E1F1A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M321 68v-9M321 68l6.5 4"
        stroke="#0E1F1A"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle cx="321" cy="68" r="3" fill="#1F3BE0" />

      <g>
        <rect x="298" y="195" width="100" height="38" rx="13" fill="rgba(14,31,26,0.1)" />
        <rect x="294" y="190" width="100" height="38" rx="13" fill="#FFFFFF" />
        <circle cx="314" cy="209" r="10" fill="#DDF3E6" />
        <path
          d="m309.6 209.3 3 3 5.4-5.8"
          fill="none"
          stroke="#1A7F4E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="331" y="206.5" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="8.5" fontWeight="800">
          2 dari 4
        </text>
        <text x="331" y="216.5" fill="#53645D" fontSize="5.8" fontWeight="500">
          dosis selesai
        </text>
      </g>

      <path
        d="M350 136c0 6 2 9 8 9-6 0-8 3-8 9 0-6-2-9-8-9 6 0 8-3 8-9Z"
        fill="#1F3BE0"
        opacity="0.8"
      />
    </svg>
  )
}

function ExamSealArt() {
  return (
    <svg {...svgProps}>
      <circle cx="342" cy="192" r="92" fill="rgba(255,255,255,0.32)" />
      <path
        d="M26 196c26-30 54-42 88-38"
        fill="none"
        stroke="#0E1F1A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
        opacity="0.32"
      />
      <path
        d="M300 30c28 4 56 22 76 52"
        fill="none"
        stroke="#0E1F1A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
        opacity="0.28"
      />

      <circle cx="74" cy="72" r="29" fill="#0E1F1A" />
      <g transform="translate(60 58) scale(1.17)" fill="none" stroke="#D8F36A" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
        <path d="m9 12 2 2 4-4" />
      </g>

      <g>
        <rect x="34" y="144" width="84" height="54" rx="16" fill="rgba(14,31,26,0.1)" />
        <rect x="30" y="139" width="84" height="54" rx="16" fill="#FFFFFF" />
        <rect x="42" y="151" width="27" height="30" rx="9" fill="#E7ECFF" />
        <rect x="49" y="162" width="13" height="10" rx="3" fill="none" stroke="#1F3BE0" strokeWidth="2" />
        <path d="M52 162v-3a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="#1F3BE0" strokeWidth="2" strokeLinecap="round" />
        <circle cx="55.5" cy="167" r="1.6" fill="#1F3BE0" />
        <rect x="77" y="154" width="26" height="5" rx="2.5" fill="#DDE8D5" />
        <rect x="77" y="164" width="20" height="5" rx="2.5" fill="#E7ECFF" />
        <rect x="77" y="174" width="26" height="5" rx="2.5" fill="#DDE8D5" />
      </g>

      <g transform="rotate(-3 210 132)">
        <rect x="131" y="35" width="164" height="224" rx="24" fill="rgba(14,31,26,0.13)" />
        <rect x="126" y="28" width="164" height="224" rx="24" fill="#FFFFFF" />
        <rect x="142" y="43" width="22" height="22" rx="7" fill="#1F3BE0" />
        <g transform="translate(146.5 47.5) scale(0.54)" fill="none" stroke="#D8F36A" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path d="m9 12 2 2 4-4" />
        </g>
        <text x="171" y="58" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="11" fontWeight="800" letterSpacing="-0.02em">
          ExamSeal
        </text>
        <rect x="246" y="45" width="30" height="15" rx="7.5" fill="#EEF6D9" />
        <circle cx="253.5" cy="52.5" r="2.2" fill="#2E7D32" />
        <text x="259" y="55" fill="#345C12" fontSize="5.6" fontWeight="800">
          Aktif
        </text>

        <text x="142" y="88" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="17" fontWeight="800" letterSpacing="-0.03em">
          Sesi Ujian
        </text>
        <text x="142" y="99" fill="#53645D" fontSize="6.8" fontWeight="500">
          Matematika · Kelas XI IPA 2
        </text>

        <rect x="142" y="108" width="72" height="82" rx="12" fill="#F4F7F0" stroke="rgba(14,31,26,0.07)" />
        <g transform="translate(151 117) scale(2.5714)">
          <QrCells />
        </g>
        <rect x="142" y="197" width="72" height="20" rx="7" fill="#0E1F1A" />
        <text
          x="178"
          y="210.2"
          textAnchor="middle"
          fill="#D8F36A"
          fontFamily="var(--font-mono)"
          fontSize="7.4"
          fontWeight="600"
          letterSpacing="0.04em"
        >
          MTH-11A
        </text>

        <rect x="224" y="108" width="52" height="36" rx="9" fill="#F4F7F0" />
        <text x="231" y="120" fill="#53645D" fontSize="5.4" fontWeight="600">
          Peserta
        </text>
        <text x="231" y="135" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="15" fontWeight="800">
          28
        </text>

        <rect x="224" y="150" width="52" height="36" rx="9" fill="#F4F7F0" />
        <text x="231" y="161.5" fill="#53645D" fontSize="4.8" fontWeight="600">
          Pelanggaran
        </text>
        <text x="231" y="177.5" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="15" fontWeight="800">
          0
        </text>

        <rect x="224" y="192" width="52" height="26" rx="9" fill="#0E1F1A" />
        <circle cx="233" cy="205" r="3" fill="#D8F36A" />
        <text x="240" y="207.4" fill="#FFFFFF" fontSize="5.4" fontWeight="700">
          Akses aman
        </text>
      </g>

      <circle cx="351" cy="75" r="40" fill="rgba(14,31,26,0.12)" />
      <circle cx="348" cy="71" r="38" fill="#FFFFFF" />
      <circle cx="348" cy="71" r="31" fill="#D8F36A" />
      <path
        d="m335 71.5 9 9 17-19"
        fill="none"
        stroke="#0E1F1A"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <g>
        <rect x="318" y="190" width="82" height="30" rx="12" fill="#1F3BE0" />
        <rect x="330" y="199" width="9" height="9" rx="2" fill="none" stroke="#FFFFFF" strokeWidth="1.5" />
        <rect x="333" y="202" width="3" height="3" fill="#D8F36A" />
        <text x="346" y="208.4" fill="#FFFFFF" fontSize="6.6" fontWeight="700">
          Terkontrol
        </text>
      </g>

      <path
        d="M362 144c0 6 2 9 8 9-6 0-8 3-8 9 0-6-2-9-8-9 6 0 8-3 8-9Z"
        fill="#FFFFFF"
        opacity="0.85"
      />
    </svg>
  )
}

function AttendioArt() {
  return (
    <svg {...svgProps}>
      <circle cx="56" cy="66" r="58" fill="rgba(255,255,255,0.32)" />
      <path
        d="M302 28c22 4 46 18 64 42"
        fill="none"
        stroke="#0E1F1A"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
        opacity="0.3"
      />

      <clipPath id="pa-at-map-clip">
        <rect x="66" y="42" width="288" height="174" rx="19" />
      </clipPath>

      <rect x="63" y="41" width="304" height="190" rx="26" fill="rgba(14,31,26,0.13)" />
      <rect x="58" y="34" width="304" height="190" rx="26" fill="#FFFFFF" />

      <g clipPath="url(#pa-at-map-clip)">
        <rect x="66" y="42" width="288" height="174" fill="#EAF0E4" />
        <rect x="84" y="56" width="94" height="42" rx="12" fill="#CDE0C1" />
        <rect x="248" y="132" width="86" height="58" rx="12" fill="#D5E4CB" />
        <rect x="76" y="154" width="72" height="56" rx="11" fill="#F3DAC3" />
        <rect x="190" y="52" width="46" height="28" rx="8" fill="#D6E2F5" />
        <rect x="250" y="54" width="72" height="38" rx="11" fill="#F2E3D2" />
        <rect x="188" y="62" width="22" height="14" rx="4" fill="#C4D6ED" />
        <circle cx="104" cy="76" r="8" fill="#B9D6AB" />
        <circle cx="132" cy="82" r="11" fill="#B9D6AB" />
        <circle cx="158" cy="72" r="7" fill="#B9D6AB" />

        <path
          d="M58 132c50-14 92 10 146-10s90-22 152-6"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="15"
          strokeLinecap="round"
        />
        <path
          d="M150 34c-10 44 14 84 0 134s10 50 12 62"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M270 34c-14 44 12 94-4 146s6 38 8 52"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M58 190c60-10 132 8 194-6s70-8 110 0"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M150 34c-10 44 14 84 0 134s10 50 12 62M270 34c-14 44 12 94-4 146s6 38 8 52"
          fill="none"
          stroke="#E4EADF"
          strokeWidth="1.4"
          strokeDasharray="7 7"
        />

        <path
          d="M110 176c36-8 52-34 78-38 22-3 24 12 32 2"
          fill="none"
          stroke="#1F3BE0"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="0.5 8.5"
        />
        <circle cx="110" cy="176" r="7" fill="#FFFFFF" stroke="#1F3BE0" strokeWidth="3" />

        <circle cx="220" cy="128" r="46" fill="rgba(31,59,224,0.13)" stroke="rgba(31,59,224,0.23)" />
        <circle cx="220" cy="128" r="33" fill="rgba(31,59,224,0.16)" />
        <circle cx="220" cy="128" r="27" fill="#1F3BE0" stroke="#FFFFFF" strokeWidth="4" />
        <path
          d="M220 111c-7.8 0-14 6.2-14 14 0 10.4 14 23 14 23s14-12.6 14-23c0-7.8-6.2-14-14-14Z"
          fill="#FFFFFF"
        />
        <circle cx="220" cy="125" r="5" fill="#1F3BE0" />
      </g>

      <g>
        <rect x="77" y="53" width="154" height="40" rx="13" fill="rgba(14,31,26,0.12)" />
        <rect x="73" y="48" width="154" height="40" rx="13" fill="#FFFFFF" />
        <circle cx="91" cy="68" r="9.5" fill="#DDF3E6" />
        <path
          d="m86.8 68.3 2.8 2.8 5.2-5.6"
          fill="none"
          stroke="#1A7F4E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="107" y="65.5" fill="#0E1F1A" fontSize="8.2" fontWeight="800">
          Lokasi terverifikasi
        </text>
        <text x="107" y="75.5" fill="#53645D" fontSize="6" fontWeight="500">
          Dalam area absensi
        </text>
      </g>

      <g>
        <rect x="273" y="170" width="116" height="64" rx="17" fill="rgba(14,31,26,0.13)" />
        <rect x="268" y="164" width="116" height="64" rx="17" fill="#FFFFFF" />
        <text x="280" y="180" fill="#53645D" fontSize="6.2" fontWeight="600">
          Absensi hari ini
        </text>
        <text x="280" y="203" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="21" fontWeight="800" letterSpacing="-0.03em">
          08:02
        </text>
        <rect x="324" y="189" width="48" height="15" rx="7.5" fill="#E6F6EC" />
        <text x="348" y="198.6" textAnchor="middle" fill="#1A7F4E" fontSize="5.6" fontWeight="800">
          Tercatat
        </text>
        <rect x="280" y="213" width="92" height="5" rx="2.5" fill="#EFECE7" />
        <rect x="280" y="213" width="70" height="5" rx="2.5" fill="#1F3BE0" />
      </g>

      <circle cx="82" cy="186" r="26" fill="rgba(14,31,26,0.12)" />
      <circle cx="78" cy="182" r="24" fill="#FFFFFF" />
      <circle cx="78" cy="182" r="18" fill="#D8F36A" />
      <path
        d="M78 172v10l6.5 4"
        fill="none"
        stroke="#0E1F1A"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M352 142c0 6 2 9 8 9-6 0-8 3-8 9 0-6-2-9-8-9 6 0 8-3 8-9Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
      <circle cx="42" cy="116" r="6" fill="#D8F36A" />
    </svg>
  )
}

function WebLaundryArt() {
  return (
    <svg {...svgProps}>
      <circle cx="362" cy="58" r="26" fill="rgba(255,255,255,0.5)" />
      <circle cx="382" cy="104" r="9" fill="none" stroke="#FFFFFF" strokeWidth="4" opacity="0.8" />
      <circle cx="46" cy="96" r="18" fill="#1F3BE0" opacity="0.16" />
      <circle cx="34" cy="132" r="6" fill="#D8F36A" />

      <path
        d="M300 24c26 6 52 22 72 48"
        fill="none"
        stroke="#1F3BE0"
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="1 9"
        opacity="0.4"
      />

      <g>
        <rect x="69" y="45" width="292" height="184" rx="18" fill="rgba(14,31,26,0.16)" />
        <rect x="64" y="38" width="292" height="184" rx="18" fill="#FFFFFF" />

        <path d="M82 38h256a18 18 0 0 1 18 18v12H64V56a18 18 0 0 1 18-18Z" fill="#F1F2F6" />
        <path d="M64 68h292" stroke="rgba(14,31,26,0.07)" />
        <circle cx="81" cy="53" r="3.4" fill="#FF8C75" />
        <circle cx="92" cy="53" r="3.4" fill="#FFD166" />
        <circle cx="103" cy="53" r="3.4" fill="#7ED6A5" />
        <rect x="154" y="45" width="112" height="16" rx="8" fill="#FFFFFF" stroke="rgba(14,31,26,0.06)" />
        <rect x="171" y="50.5" width="5" height="5" rx="1.5" fill="none" stroke="#53645D" strokeWidth="1.2" />
        <text x="181" y="55.2" fill="#53645D" fontFamily="var(--font-mono)" fontSize="5.4" fontWeight="500">
          laundry.app/pesanan
        </text>

        <path d="M64 68h38v136H82a18 18 0 0 1-18-18Z" fill="#0E1F1A" />
        <rect x="75" y="80" width="16" height="16" rx="5" fill="#D8F36A" />
        <rect x="79.5" y="84" width="7" height="8" rx="1.8" fill="none" stroke="#0E1F1A" strokeWidth="1.3" />
        <circle cx="83" cy="89.2" r="1.6" fill="none" stroke="#0E1F1A" strokeWidth="1.2" />
        <circle cx="80" cy="86.8" r="0.7" fill="#0E1F1A" />
        <rect x="77" y="106" width="12" height="12" rx="3.5" fill="rgba(255,255,255,0.13)" />
        <circle cx="83" cy="112" r="2.2" fill="#D8F36A" />
        <rect x="78" y="127" width="10" height="10" rx="3" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
        <circle cx="83" cy="145" r="4.5" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="1.4" />
        <path d="M77 164h12M78 169h10" stroke="rgba(255,255,255,0.42)" strokeWidth="1.5" strokeLinecap="round" />

        <circle cx="83" cy="199" r="7" fill="#E7ECFF" />
        <text x="83" y="201.6" textAnchor="middle" fill="#1F3BE0" fontSize="6.5" fontWeight="800">
          A
        </text>

        <text x="112" y="80" fill="#53645D" fontSize="5.4" fontWeight="500">
          Selasa, 22 Des
        </text>
        <text x="112" y="94" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="15" fontWeight="800" letterSpacing="-0.03em">
          Pesanan
        </text>
        <rect x="278" y="78" width="64" height="20" rx="7" fill="#1F3BE0" />
        <path d="M287 88h7M290.5 84.5v7" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <text x="297" y="90.6" fill="#FFFFFF" fontSize="5.6" fontWeight="700">
          Pesanan baru
        </text>

        <rect x="112" y="106" width="72" height="34" rx="9" fill="#F6F8FB" stroke="rgba(14,31,26,0.06)" />
        <text x="119" y="118" fill="#53645D" fontSize="5.2" fontWeight="600">
          Hari ini
        </text>
        <text x="119" y="133" fill="#1F3BE0" fontFamily="var(--font-display)" fontSize="13" fontWeight="800">
          24
        </text>

        <rect x="190" y="106" width="72" height="34" rx="9" fill="#F6F8FB" stroke="rgba(14,31,26,0.06)" />
        <text x="197" y="118" fill="#53645D" fontSize="5.2" fontWeight="600">
          Diproses
        </text>
        <text x="197" y="133" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="13" fontWeight="800">
          9
        </text>

        <rect x="268" y="106" width="74" height="34" rx="9" fill="#F6F8FB" stroke="rgba(14,31,26,0.06)" />
        <text x="275" y="118" fill="#53645D" fontSize="5.2" fontWeight="600">
          Siap diambil
        </text>
        <text x="275" y="133" fill="#0E1F1A" fontFamily="var(--font-display)" fontSize="13" fontWeight="800">
          8
        </text>

        <rect x="112" y="146" width="230" height="62" rx="10" fill="#FFFFFF" stroke="rgba(14,31,26,0.08)" />
        <path d="M122 146.5h210a9.5 9.5 0 0 1 9.5 9.5v6h-229v-6a9.5 9.5 0 0 1 9.5-9.5Z" fill="#F6F8FB" />
        <text x="120" y="156.6" fill="#53645D" fontSize="5" fontWeight="600">
          Kode
        </text>
        <text x="152" y="156.6" fill="#53645D" fontSize="5" fontWeight="600">
          Pelanggan
        </text>
        <text x="214" y="156.6" fill="#53645D" fontSize="5" fontWeight="600">
          Layanan
        </text>
        <text x="291" y="156.6" fill="#53645D" fontSize="5" fontWeight="600">
          Status
        </text>

        <text x="120" y="175.2" fill="#1F3BE0" fontFamily="var(--font-mono)" fontSize="5.3" fontWeight="600">
          #024
        </text>
        <text x="152" y="175.2" fill="#0E1F1A" fontSize="5.6" fontWeight="600">
          Rani P.
        </text>
        <text x="214" y="175.2" fill="#0E1F1A" fontSize="5.6" fontWeight="600">
          Cuci setrika
        </text>
        <rect x="291" y="168" width="42" height="13" rx="6.5" fill="#E7ECFF" />
        <text x="312" y="176.6" textAnchor="middle" fill="#1F3BE0" fontSize="4.7" fontWeight="800">
          Diproses
        </text>

        <path d="M120 185.5h214" stroke="rgba(14,31,26,0.06)" />

        <text x="120" y="196.4" fill="#1F3BE0" fontFamily="var(--font-mono)" fontSize="5.3" fontWeight="600">
          #023
        </text>
        <text x="152" y="196.4" fill="#0E1F1A" fontSize="5.6" fontWeight="600">
          Budi S.
        </text>
        <text x="214" y="196.4" fill="#0E1F1A" fontSize="5.6" fontWeight="600">
          Cuci kering
        </text>
        <rect x="291" y="190" width="42" height="13" rx="6.5" fill="#D8F36A" />
        <text x="312" y="198.4" textAnchor="middle" fill="#0E1F1A" fontSize="4.7" fontWeight="800">
          Siap diambil
        </text>
      </g>

      <g>
        <rect x="31" y="180" width="112" height="48" rx="15" fill="rgba(14,31,26,0.14)" />
        <rect x="26" y="174" width="112" height="48" rx="15" fill="#FFFFFF" />
        <circle cx="46" cy="198" r="10" fill="#DDF3E6" />
        <path
          d="m41.6 198.3 3 3 5.4-5.8"
          fill="none"
          stroke="#1A7F4E"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text x="63" y="195" fill="#0E1F1A" fontSize="7.2" fontWeight="800">
          Pesanan #024
        </text>
        <text x="63" y="205" fill="#53645D" fontSize="5.8" fontWeight="500">
          Siap diambil
        </text>
      </g>

      <circle cx="352" cy="190" r="28" fill="rgba(14,31,26,0.12)" />
      <circle cx="348" cy="186" r="26" fill="#FFFFFF" />
      <circle cx="348" cy="186" r="20" fill="#D8F36A" />
      <path
        d="M354 176c.6 4 2.6 6 6.6 6.6-4 .6-6 2.6-6.6 6.6-.6-4-2.6-6-6.6-6.6 4-.6 6-2.6 6.6-6.6Z"
        fill="#0E1F1A"
      />
    </svg>
  )
}

export function ProjectArt({ id }: { id: ProjectId }) {
  if (id === 'jagadosis') return <JagaDosisArt />
  if (id === 'examseal') return <ExamSealArt />
  if (id === 'attendio') return <AttendioArt />
  return <WebLaundryArt />
}
