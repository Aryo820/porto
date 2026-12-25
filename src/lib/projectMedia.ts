import examMode from "../assets/app/exam-1.jpg";
import examScan from "../assets/app/exam-2.jpg";
import examSessions from "../assets/app/exam-3.jpg";
import jagaDosisBeranda from "../assets/app/jagadosis-1.jpg";
import jagaDosisRiwayat from "../assets/app/jagadosis-2.jpg";
import jagaDosisObat from "../assets/app/jagadosis-3.jpg";
import attendioBeranda from "../assets/app/attendio-1.jpg";
import attendioRiwayat from "../assets/app/attendio-2.jpg";
import attendioIzin from "../assets/app/attendio-3.jpg";
import attendioIcon from "../assets/icon/attendio.png";
import examIcon from "../assets/icon/exam.png";
import jagadosisIcon from "../assets/icon/jagadosis.png";
import laundrixShot from "../assets/laundrix.png";
import type { ProjectId } from "../data/portfolio";

export type ProjectPreviewImage = {
  src: string;
  alt: string;
};

export type ProjectAsset = {
  src: string;
  kind: "logo" | "screenshot";
  logoPadding?: string;
  previews?: ProjectPreviewImage[];
};

export const projectAssets: Partial<Record<ProjectId, ProjectAsset>> = {
  examseal: {
    src: examIcon,
    kind: "logo",
    previews: [
      {
        src: examMode,
        alt: "Tangkapan layar halaman pilih mode ExamSeal untuk masuk sebagai siswa atau guru.",
      },
      {
        src: examScan,
        alt: "Tangkapan layar halaman Scan QR Ujian ExamSeal dengan bingkai kamera dan tombol pilih dari galeri.",
      },
      {
        src: examSessions,
        alt: "Tangkapan layar halaman Sesi Guru ExamSeal untuk membuat QR ujian dan melihat sesi tersimpan.",
      },
    ],
  },
  jagadosis: {
    src: jagadosisIcon,
    kind: "logo",
    previews: [
      {
        src: jagaDosisBeranda,
        alt: "Tangkapan layar beranda JagaDosis yang menampilkan kepatuhan hari ini, streak, dan jadwal terdekat.",
      },
      {
        src: jagaDosisRiwayat,
        alt: "Tangkapan layar riwayat JagaDosis yang menampilkan kepatuhan total, streak, pencapaian, dan tab mingguan.",
      },
      {
        src: jagaDosisObat,
        alt: "Tangkapan layar daftar obat aktif JagaDosis yang menampilkan Panadol dengan jadwal minum pukul 08.00.",
      },
    ],
  },
  attendio: {
    src: attendioIcon,
    kind: "logo",
    logoPadding: "p-1",
    previews: [
      {
        src: attendioBeranda,
        alt: "Tangkapan layar beranda Attendio yang menampilkan absensi hari ini, tombol Check In dan Check Out, statistik hadir dan terlambat, serta lokasi Anda.",
      },
      {
        src: attendioRiwayat,
        alt: "Tangkapan layar halaman Riwayat Attendio yang menampilkan statistik kehadiran dan daftar riwayat kehadiran berstatus Hadir.",
      },
      {
        src: attendioIzin,
        alt: "Tangkapan layar formulir Ajukan Izin Attendio dengan pilihan tanggal berhalangan, jenis keterangan, alasan detail, dan unggah bukti.",
      },
    ],
  },
  laundrix: { src: laundrixShot, kind: "screenshot" },
};
