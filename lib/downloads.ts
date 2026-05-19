export interface DownloadFile {
  id: string;
  name: string;
  course: string;
  topics: string[];
  url: string;
  description: string;
}

export const downloadFiles: DownloadFile[] = [
  {
    id: "vlookup-tes-kerja",
    name: "Latihan VLOOKUP Tes Kerja",
    course: "VLOOKUP untuk Tes Kerja Admin",
    topics: ["VLOOKUP", "Tes Kerja", "HR Admin"],
    url: "/download/files/vlookup-tes-kerja.xlsx",
    description: "Dataset kandidat, tabel referensi, dan soal lookup bertingkat.",
  },
  {
    id: "pivot-sales",
    name: "Pivot Table Sales Dashboard",
    course: "Pivot Table Dasar",
    topics: ["Pivot Table", "Dashboard"],
    url: "/download/files/pivot-sales-dashboard.xlsx",
    description: "Data transaksi untuk latihan ringkasan penjualan dan visual dashboard.",
  },
  {
    id: "shortcut-cheatsheet",
    name: "Cheatsheet Shortcut Excel",
    course: "Productivity Lab",
    topics: ["Shortcut", "Produktivitas"],
    url: "/download/files/shortcut-cheatsheet.pdf",
    description: "Daftar shortcut prioritas untuk kerja cepat di Windows dan Mac.",
  },
  {
    id: "index-match-hr",
    name: "INDEX-MATCH Data Karyawan",
    course: "INDEX-MATCH untuk Data Karyawan",
    topics: ["INDEX-MATCH", "HR Admin"],
    url: "/download/files/index-match-hr.xlsx",
    description: "File latihan pencarian data karyawan dengan lookup fleksibel.",
  },
  {
    id: "sumproduct-sales",
    name: "SUMPRODUCT Analisis Target",
    course: "SUMPRODUCT untuk Analisis Penjualan",
    topics: ["SUMPRODUCT", "Formula"],
    url: "/download/files/sumproduct-target.xlsx",
    description: "Studi kasus multi-kriteria tanpa kolom bantu.",
  },
  {
    id: "payroll-template",
    name: "Template Payroll Checker",
    course: "Mentorship Case Study",
    topics: ["HR Admin", "Data Cleaning"],
    url: "/download/files/payroll-checker.xlsx",
    description: "Template validasi lembur, tunjangan, dan potongan sederhana.",
  },
];
