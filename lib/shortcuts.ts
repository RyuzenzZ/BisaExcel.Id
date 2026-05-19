import { createClient } from "@supabase/supabase-js";

import type { Database } from "@/lib/supabase/types";
import type { Shortcut, ShortcutCategory } from "@/types";

export const SHORTCUT_CATEGORIES: ShortcutCategory[] = [
  "Navigasi",
  "Edit",
  "Format",
  "Formula",
  "Data",
  "Tampilan",
];

export const fallbackShortcuts: Shortcut[] = [
  ["toggle-filter", "Toggle Filter", "Ctrl+Shift+L", "Cmd+Shift+F", "Data", "Menyalakan atau mematikan filter pada range data aktif.", "Saring tabel kandidat berdasarkan status lulus."],
  ["autosum", "AutoSum", "Alt+=", "Cmd+Shift+T", "Formula", "Menambahkan fungsi SUM otomatis pada baris atau kolom angka.", "Jumlahkan total omzet di bawah kolom angka."],
  ["buat-table", "Buat Table", "Ctrl+T", "Cmd+T", "Format", "Mengubah range data menjadi Excel Table dengan filter dan style.", "Ubah data transaksi menjadi Table sebelum dashboard."],
  ["absolute-reference", "Ulangi / Absolute Reference", "F4", "Cmd+T", "Formula", "Mengulang aksi terakhir atau mengubah referensi rumus menjadi absolut.", "Ubah A1 menjadi $A$1 saat menulis VLOOKUP."],
  ["tanggal-hari-ini", "Tanggal Hari Ini", "Ctrl+;", "Ctrl+;", "Edit", "Mengisi sel aktif dengan tanggal hari ini.", "Isi tanggal input data tanpa mengetik manual."],
  ["waktu-sekarang", "Waktu Sekarang", "Ctrl+Shift+:", "Cmd+;", "Edit", "Mengisi sel aktif dengan waktu saat ini.", "Catat waktu update laporan secara cepat."],
  ["copy", "Copy", "Ctrl+C", "Cmd+C", "Edit", "Menyalin sel atau range yang dipilih.", "Salin formula dari baris contoh."],
  ["paste", "Paste", "Ctrl+V", "Cmd+V", "Edit", "Menempelkan konten dari clipboard.", "Tempel data dari sistem HR ke worksheet."],
  ["cut", "Cut", "Ctrl+X", "Cmd+X", "Edit", "Memindahkan sel atau range yang dipilih.", "Pindahkan kolom catatan ke sheet arsip."],
  ["undo", "Undo", "Ctrl+Z", "Cmd+Z", "Edit", "Membatalkan aksi terakhir.", "Kembalikan formula yang tidak sengaja terhapus."],
  ["redo", "Redo", "Ctrl+Y", "Cmd+Y", "Edit", "Mengulang aksi yang baru dibatalkan.", "Balikkan undo jika perubahan ternyata benar."],
  ["save", "Save Workbook", "Ctrl+S", "Cmd+S", "Edit", "Menyimpan workbook aktif.", "Simpan file sebelum perubahan besar."],
  ["find", "Find", "Ctrl+F", "Cmd+F", "Navigasi", "Mencari teks, angka, atau formula di workbook.", "Cari nama karyawan di daftar absensi."],
  ["replace", "Replace", "Ctrl+H", "Ctrl+H", "Edit", "Mengganti teks atau nilai secara massal.", "Ganti kode cabang lama dengan kode baru."],
  ["go-to", "Go To", "Ctrl+G", "Ctrl+G", "Navigasi", "Membuka dialog Go To untuk lompat ke sel tertentu.", "Lompat langsung ke cell AA5000."],
  ["pilih-kolom", "Pilih Kolom", "Ctrl+Space", "Ctrl+Space", "Navigasi", "Memilih seluruh kolom pada sel aktif.", "Pilih kolom gaji sebelum format angka."],
  ["pilih-baris", "Pilih Baris", "Shift+Space", "Shift+Space", "Navigasi", "Memilih seluruh baris pada sel aktif.", "Pilih baris transaksi salah sebelum dihapus."],
  ["pilih-region", "Pilih Region Data", "Ctrl+A", "Cmd+A", "Navigasi", "Memilih area data aktif atau seluruh sheet.", "Blok tabel mentah sebelum dibuat Table."],
  ["lompat-ujung-data", "Lompat Ujung Data", "Ctrl+Arrow", "Cmd+Arrow", "Navigasi", "Berpindah ke batas data berikutnya sesuai arah panah.", "Lompat ke baris terakhir data penjualan."],
  ["seleksi-ujung-data", "Seleksi Sampai Ujung Data", "Ctrl+Shift+Arrow", "Cmd+Shift+Arrow", "Navigasi", "Memilih data dari sel aktif sampai batas data berikutnya.", "Blok semua nilai omzet sampai baris terakhir."],
  ["sheet-berikutnya", "Sheet Berikutnya", "Ctrl+PageDown", "Option+ArrowRight", "Navigasi", "Berpindah ke worksheet berikutnya.", "Pindah dari raw data ke pivot."],
  ["sheet-sebelumnya", "Sheet Sebelumnya", "Ctrl+PageUp", "Option+ArrowLeft", "Navigasi", "Berpindah ke worksheet sebelumnya.", "Kembali ke sheet input dari dashboard."],
  ["bold", "Bold", "Ctrl+B", "Cmd+B", "Format", "Membuat teks menjadi tebal.", "Tebalkan header tabel rekap bulanan."],
  ["italic", "Italic", "Ctrl+I", "Cmd+I", "Format", "Membuat teks menjadi miring.", "Beri penekanan pada catatan asumsi."],
  ["underline", "Underline", "Ctrl+U", "Cmd+U", "Format", "Memberi garis bawah pada teks.", "Tandai subjudul laporan."],
  ["format-cells", "Format Cells", "Ctrl+1", "Cmd+1", "Format", "Membuka dialog format sel.", "Ubah angka menjadi format Rupiah."],
  ["currency-format", "Currency Format", "Ctrl+Shift+$", "Ctrl+Shift+$", "Format", "Menerapkan format mata uang.", "Format kolom harga sebagai nilai uang."],
  ["percent-format", "Percent Format", "Ctrl+Shift+%", "Ctrl+Shift+%", "Format", "Menerapkan format persentase.", "Format kolom growth sebagai persentase."],
  ["general-format", "General Format", "Ctrl+Shift+~", "Ctrl+Shift+~", "Format", "Mengembalikan format angka ke General.", "Pulihkan angka yang berubah menjadi tanggal."],
  ["insert-row-column", "Insert Row/Column", "Ctrl+Shift++", "Cmd+Shift++", "Edit", "Menyisipkan baris, kolom, atau sel baru.", "Tambah baris untuk data karyawan baru."],
  ["delete-row-column", "Delete Row/Column", "Ctrl+-", "Cmd+-", "Edit", "Menghapus baris, kolom, atau sel terpilih.", "Hapus kolom bantu setelah analisis selesai."],
  ["edit-cell", "Edit Cell", "F2", "Ctrl+U", "Edit", "Mengedit isi sel aktif tanpa menghapus kontennya.", "Perbaiki satu argumen dalam formula panjang."],
  ["new-line-cell", "New Line in Cell", "Alt+Enter", "Ctrl+Option+Return", "Edit", "Membuat baris baru di dalam sel.", "Pisahkan catatan alamat menjadi dua baris."],
  ["insert-function", "Insert Function", "Shift+F3", "Shift+F3", "Formula", "Membuka dialog Insert Function.", "Cari fungsi yang sesuai saat lupa nama formula."],
  ["calculate-now", "Calculate Now", "F9", "Cmd+=", "Formula", "Menghitung ulang workbook.", "Refresh formula setelah mengubah asumsi."],
  ["show-formulas", "Show Formulas", "Ctrl+`", "Ctrl+`", "Formula", "Menampilkan atau menyembunyikan formula di sheet.", "Audit semua formula sebelum file dikirim."],
  ["create-pivottable", "Create PivotTable", "Alt+N+V", "Cmd+Option+P", "Data", "Membuka perintah pembuatan PivotTable.", "Ringkas ribuan baris transaksi per kategori."],
  ["flash-fill", "Flash Fill", "Ctrl+E", "Ctrl+E", "Data", "Mengisi pola data otomatis berdasarkan contoh.", "Pisahkan nama depan dari nama lengkap."],
  ["data-validation", "Data Validation", "Alt+A+V+V", "Cmd+Option+V", "Data", "Membuka pengaturan validasi data.", "Buat dropdown status lulus atau gagal."],
  ["hide-row", "Hide Row", "Ctrl+9", "Ctrl+9", "Tampilan", "Menyembunyikan baris yang dipilih.", "Sembunyikan baris asumsi internal."],
  ["unhide-row", "Unhide Row", "Ctrl+Shift+9", "Ctrl+Shift+9", "Tampilan", "Menampilkan kembali baris tersembunyi.", "Buka kembali baris detail yang disembunyikan."],
  ["hide-column", "Hide Column", "Ctrl+0", "Ctrl+0", "Tampilan", "Menyembunyikan kolom yang dipilih.", "Sembunyikan kolom bantu dari dashboard."],
  ["zoom-dialog", "Zoom Dialog", "Alt+W+Q", "Cmd+Option+8", "Tampilan", "Membuka pengaturan zoom worksheet.", "Sesuaikan zoom saat presentasi laporan."],
].map(
  ([
    id,
    nama,
    kombinasi_windows,
    kombinasi_mac,
    kategori,
    deskripsi,
    contoh_penggunaan,
  ]) => ({
    id,
    nama,
    kombinasi_windows,
    kombinasi_mac,
    kategori: kategori as ShortcutCategory,
    deskripsi,
    contoh_penggunaan,
  }),
);

function getPublicClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseAnonKey) {
    return null;
  }

  return createClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

export async function getShortcuts() {
  const supabase = getPublicClient();

  if (!supabase) {
    return fallbackShortcuts;
  }

  const { data, error } = await supabase
    .from("shortcut")
    .select("id,nama,kombinasi_windows,kombinasi_mac,kategori,deskripsi,contoh_penggunaan")
    .order("kategori", { ascending: true })
    .order("nama", { ascending: true });

  if (error || !data) {
    return fallbackShortcuts;
  }

  return data.map((shortcut) => ({
    ...shortcut,
    kategori: shortcut.kategori as ShortcutCategory | null,
  }));
}
