create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text unique,
  tier text not null default 'free' check (tier in ('free', 'member', 'premium')),
  badges jsonb not null default '[]',
  created_at timestamptz not null default now()
);

create table public.kursus (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  judul text not null,
  deskripsi text,
  level text check (level in ('pemula', 'menengah', 'mahir')),
  topik text[],
  youtube_id text,
  chapters jsonb,
  duration_minutes int not null default 0,
  file_latihan_url text,
  is_premium boolean not null default false,
  urutan int,
  created_at timestamptz not null default now()
);

create table public.soal (
  id uuid primary key default gen_random_uuid(),
  kursus_id uuid references public.kursus(id) on delete cascade,
  pertanyaan text not null,
  pilihan jsonb not null,
  jawaban_benar text not null,
  penjelasan text,
  tingkat_kesulitan int check (tingkat_kesulitan between 1 and 5),
  is_premium boolean not null default false
);

create table public.user_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  kursus_id uuid references public.kursus(id) on delete cascade,
  selesai boolean not null default false,
  progress_percent int not null default 0 check (progress_percent between 0 and 100),
  skor_quiz int,
  updated_at timestamptz not null default now(),
  unique (user_id, kursus_id)
);

create table public.shortcut (
  id uuid primary key default gen_random_uuid(),
  nama text not null,
  kombinasi_windows text,
  kombinasi_mac text,
  kategori text,
  deskripsi text,
  contoh_penggunaan text
);

create table public.user_shortcut (
  user_id uuid references public.profiles(id) on delete cascade,
  shortcut_id uuid references public.shortcut(id) on delete cascade,
  dikuasai boolean not null default false,
  mastered_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, shortcut_id)
);

create table public.user_lab_activity (
  user_id uuid references public.profiles(id) on delete cascade,
  activity_date date not null default current_date,
  opened_at timestamptz not null default now(),
  primary key (user_id, activity_date)
);

create table public.esport_challenge (
  id uuid primary key default gen_random_uuid(),
  judul text not null,
  deskripsi text,
  file_soal_url text,
  deadline timestamptz,
  aktif boolean not null default true
);

create table public.esport_submission (
  id uuid primary key default gen_random_uuid(),
  challenge_id uuid references public.esport_challenge(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  waktu_selesai_detik int,
  file_jawaban_url text,
  skor int,
  submitted_at timestamptz not null default now()
);

create table public.download_leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  nama text,
  file_diminta text,
  created_at timestamptz not null default now()
);

create index kursus_urutan_idx on public.kursus (urutan);
create index kursus_level_idx on public.kursus (level);
create index soal_kursus_id_idx on public.soal (kursus_id);
create index user_progress_user_id_idx on public.user_progress (user_id);
create index shortcut_kategori_idx on public.shortcut (kategori);
create index esport_submission_challenge_id_idx on public.esport_submission (challenge_id);
create index download_leads_email_idx on public.download_leads (email);

alter table public.profiles enable row level security;
alter table public.kursus enable row level security;
alter table public.soal enable row level security;
alter table public.user_progress enable row level security;
alter table public.shortcut enable row level security;
alter table public.user_shortcut enable row level security;
alter table public.user_lab_activity enable row level security;
alter table public.esport_challenge enable row level security;
alter table public.esport_submission enable row level security;
alter table public.download_leads enable row level security;

create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "kursus_select_all" on public.kursus
  for select using (true);

create policy "soal_select_free_or_member" on public.soal
  for select using (
    is_premium = false
    or exists (
      select 1
      from public.profiles
      where profiles.id = auth.uid()
        and profiles.tier in ('member', 'premium')
    )
  );

create policy "user_progress_select_own" on public.user_progress
  for select using (auth.uid() = user_id);

create policy "user_progress_insert_own" on public.user_progress
  for insert with check (auth.uid() = user_id);

create policy "user_progress_update_own" on public.user_progress
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "shortcut_select_all" on public.shortcut
  for select using (true);

create policy "user_shortcut_select_own" on public.user_shortcut
  for select using (auth.uid() = user_id);

create policy "user_shortcut_insert_own" on public.user_shortcut
  for insert with check (auth.uid() = user_id);

create policy "user_shortcut_update_own" on public.user_shortcut
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "user_lab_activity_select_own" on public.user_lab_activity
  for select using (auth.uid() = user_id);

create policy "user_lab_activity_insert_own" on public.user_lab_activity
  for insert with check (auth.uid() = user_id);

create policy "esport_challenge_select_active" on public.esport_challenge
  for select using (aktif = true);

create policy "esport_submission_select_own" on public.esport_submission
  for select using (auth.uid() = user_id);

create policy "esport_submission_insert_own" on public.esport_submission
  for insert with check (auth.uid() = user_id);

create policy "esport_submission_update_own" on public.esport_submission
  for update using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "download_leads_insert_public" on public.download_leads
  for insert with check (true);

insert into public.shortcut (nama, kombinasi_windows, kombinasi_mac, kategori, deskripsi, contoh_penggunaan) values
  ('Toggle Filter', 'Ctrl+Shift+L', 'Cmd+Shift+F', 'Data', 'Menyalakan atau mematikan filter pada range data aktif.', 'Pakai saat ingin menyaring tabel kandidat berdasarkan status lulus.'),
  ('AutoSum', 'Alt+=', 'Cmd+Shift+T', 'Formula', 'Menambahkan fungsi SUM otomatis pada baris atau kolom angka.', 'Gunakan di bawah kolom omzet untuk menjumlahkan total penjualan.'),
  ('Buat Table', 'Ctrl+T', 'Cmd+T', 'Format', 'Mengubah range data menjadi Excel Table dengan filter dan style.', 'Ubah data transaksi menjadi Table sebelum membuat dashboard.'),
  ('Ulangi / Absolute Reference', 'F4', 'Cmd+T', 'Formula', 'Mengulang aksi terakhir atau mengubah referensi rumus menjadi absolut.', 'Tekan F4 pada A1 agar berubah menjadi $A$1 saat menulis VLOOKUP.'),
  ('Tanggal Hari Ini', 'Ctrl+;', 'Ctrl+;', 'Edit', 'Mengisi sel aktif dengan tanggal hari ini.', 'Isi tanggal input data tanpa mengetik manual.'),
  ('Waktu Sekarang', 'Ctrl+Shift+:', 'Cmd+;', 'Edit', 'Mengisi sel aktif dengan waktu saat ini.', 'Catat waktu update laporan secara cepat.'),
  ('Copy', 'Ctrl+C', 'Cmd+C', 'Edit', 'Menyalin sel atau range yang dipilih.', 'Salin formula dari baris contoh ke area kerja lain.'),
  ('Paste', 'Ctrl+V', 'Cmd+V', 'Edit', 'Menempelkan konten dari clipboard.', 'Tempel data dari sistem HR ke worksheet pembersihan data.'),
  ('Cut', 'Ctrl+X', 'Cmd+X', 'Edit', 'Memindahkan sel atau range yang dipilih.', 'Pindahkan kolom catatan ke sheet arsip.'),
  ('Undo', 'Ctrl+Z', 'Cmd+Z', 'Edit', 'Membatalkan aksi terakhir.', 'Kembalikan formula yang tidak sengaja terhapus.'),
  ('Redo', 'Ctrl+Y', 'Cmd+Y', 'Edit', 'Mengulang aksi yang baru dibatalkan.', 'Balikkan undo jika perubahan ternyata benar.'),
  ('Save Workbook', 'Ctrl+S', 'Cmd+S', 'Edit', 'Menyimpan workbook aktif.', 'Simpan file sebelum menjalankan perubahan besar.'),
  ('Find', 'Ctrl+F', 'Cmd+F', 'Navigasi', 'Mencari teks, angka, atau formula di workbook.', 'Cari nama karyawan tertentu di daftar absensi.'),
  ('Replace', 'Ctrl+H', 'Ctrl+H', 'Edit', 'Mengganti teks atau nilai secara massal.', 'Ganti kode cabang lama dengan kode cabang baru.'),
  ('Go To', 'Ctrl+G', 'Ctrl+G', 'Navigasi', 'Membuka dialog Go To untuk lompat ke sel tertentu.', 'Lompat langsung ke cell AA5000 dalam dataset besar.'),
  ('Pilih Kolom', 'Ctrl+Space', 'Ctrl+Space', 'Navigasi', 'Memilih seluruh kolom pada sel aktif.', 'Pilih kolom gaji sebelum mengubah format angka.'),
  ('Pilih Baris', 'Shift+Space', 'Shift+Space', 'Navigasi', 'Memilih seluruh baris pada sel aktif.', 'Pilih baris transaksi salah sebelum menghapusnya.'),
  ('Pilih Region Data', 'Ctrl+A', 'Cmd+A', 'Navigasi', 'Memilih area data aktif atau seluruh sheet.', 'Pilih tabel mentah sebelum menerapkan format Table.'),
  ('Lompat Ujung Data', 'Ctrl+Arrow', 'Cmd+Arrow', 'Navigasi', 'Berpindah ke batas data berikutnya sesuai arah panah.', 'Lompat ke baris terakhir data penjualan.'),
  ('Seleksi Sampai Ujung Data', 'Ctrl+Shift+Arrow', 'Cmd+Shift+Arrow', 'Navigasi', 'Memilih data dari sel aktif sampai batas data berikutnya.', 'Blok semua nilai omzet dari baris pertama sampai terakhir.'),
  ('Sheet Berikutnya', 'Ctrl+PageDown', 'Option+ArrowRight', 'Navigasi', 'Berpindah ke worksheet berikutnya.', 'Pindah dari sheet raw data ke sheet pivot.'),
  ('Sheet Sebelumnya', 'Ctrl+PageUp', 'Option+ArrowLeft', 'Navigasi', 'Berpindah ke worksheet sebelumnya.', 'Kembali ke sheet input dari sheet dashboard.'),
  ('Bold', 'Ctrl+B', 'Cmd+B', 'Format', 'Membuat teks menjadi tebal.', 'Tebalkan header tabel rekap bulanan.'),
  ('Italic', 'Ctrl+I', 'Cmd+I', 'Format', 'Membuat teks menjadi miring.', 'Beri penekanan pada catatan asumsi.'),
  ('Underline', 'Ctrl+U', 'Cmd+U', 'Format', 'Memberi garis bawah pada teks.', 'Tandai subjudul laporan.'),
  ('Format Cells', 'Ctrl+1', 'Cmd+1', 'Format', 'Membuka dialog format sel.', 'Ubah angka menjadi format Rupiah.'),
  ('Currency Format', 'Ctrl+Shift+$', 'Ctrl+Shift+$', 'Format', 'Menerapkan format mata uang.', 'Format kolom harga sebagai nilai uang.'),
  ('Percent Format', 'Ctrl+Shift+%', 'Ctrl+Shift+%', 'Format', 'Menerapkan format persentase.', 'Format kolom growth sebagai persentase.'),
  ('General Format', 'Ctrl+Shift+~', 'Ctrl+Shift+~', 'Format', 'Mengembalikan format angka ke General.', 'Pulihkan angka yang berubah menjadi tanggal.'),
  ('Insert Row/Column', 'Ctrl+Shift++', 'Cmd+Shift++', 'Edit', 'Menyisipkan baris, kolom, atau sel baru.', 'Tambah baris untuk data karyawan baru.'),
  ('Delete Row/Column', 'Ctrl+-', 'Cmd+-', 'Edit', 'Menghapus baris, kolom, atau sel terpilih.', 'Hapus kolom bantu setelah analisis selesai.'),
  ('Edit Cell', 'F2', 'Ctrl+U', 'Edit', 'Mengedit isi sel aktif tanpa menghapus kontennya.', 'Perbaiki satu argumen dalam formula panjang.'),
  ('New Line in Cell', 'Alt+Enter', 'Ctrl+Option+Return', 'Edit', 'Membuat baris baru di dalam sel.', 'Pisahkan catatan alamat menjadi dua baris.'),
  ('Insert Function', 'Shift+F3', 'Shift+F3', 'Formula', 'Membuka dialog Insert Function.', 'Cari fungsi yang sesuai saat lupa nama formula.'),
  ('Calculate Now', 'F9', 'Cmd+=', 'Formula', 'Menghitung ulang workbook.', 'Refresh hasil formula setelah mengubah asumsi.'),
  ('Show Formulas', 'Ctrl+`', 'Ctrl+`', 'Formula', 'Menampilkan atau menyembunyikan formula di sheet.', 'Audit semua formula sebelum file dikirim.'),
  ('Create PivotTable', 'Alt+N+V', 'Cmd+Option+P', 'Data', 'Membuka perintah pembuatan PivotTable.', 'Ringkas ribuan baris transaksi per kategori.'),
  ('Flash Fill', 'Ctrl+E', 'Ctrl+E', 'Data', 'Mengisi pola data otomatis berdasarkan contoh.', 'Pisahkan nama depan dari nama lengkap.'),
  ('Data Validation', 'Alt+A+V+V', 'Cmd+Option+V', 'Data', 'Membuka pengaturan validasi data.', 'Buat dropdown status lulus atau gagal.'),
  ('Hide Row', 'Ctrl+9', 'Ctrl+9', 'Tampilan', 'Menyembunyikan baris yang dipilih.', 'Sembunyikan baris asumsi internal sebelum presentasi.'),
  ('Unhide Row', 'Ctrl+Shift+9', 'Ctrl+Shift+9', 'Tampilan', 'Menampilkan kembali baris tersembunyi.', 'Buka kembali baris detail yang disembunyikan.'),
  ('Hide Column', 'Ctrl+0', 'Ctrl+0', 'Tampilan', 'Menyembunyikan kolom yang dipilih.', 'Sembunyikan kolom bantu dari dashboard.'),
  ('Zoom Dialog', 'Alt+W+Q', 'Cmd+Option+8', 'Tampilan', 'Membuka pengaturan zoom worksheet.', 'Sesuaikan zoom saat presentasi laporan.');
