# Dharma & Rekan — Website Firma Hukum & Sistem Manajemen Artikel

Website profil firma hukum profesional berbahasa Indonesia yang terinspirasi dari struktur dan wibawa editorial **DNT Lawyers** (`dntlawyers.com`), dilengkapi daftar layanan hukum, profil tim advokat, ruang baca artikel hukum, serta portal admin berbasis cloud untuk membuat, mengedit, dan menghapus artikel secara real-time.

---

## User Review & Critical Decisions

> [!IMPORTANT] **Keputusan yang Telah Dikonfirmasi (Hasil Tanya Jawab)**
> - **Bahasa Utama**: Seluruh antarmuka, navigasi, profil layanan, biografi pengacara, dan artikel menggunakan **Bahasa Indonesia**.
> - **Manajemen Artikel & Database**: Menggunakan **database cloud (Firebase Firestore)** dengan **login admin (Google Sign-In via Firebase Auth)** agar hanya admin terotorisasi yang dapat membuat, mengedit, menerbitkan/mengarsipkan, dan menghapus artikel, sementara pengunjung publik dapat membaca artikel secara bebas.
> - **Identitas Visual**: Palet **Navy klasik dan emas hangat di atas latar gading** (*warm ivory*), dipadukan dengan tipografi editorial berwibawa.
> - **Cakupan Halaman Utama**: Fokus pada **Profil Pengacara**, **Daftar Layanan Hukum**, **Artikel & Wawasan Hukum** (publik + admin CMS), serta formulir konsultasi hukum.

> [!NOTE] **Asumsi Bawaan yang Dapat Disesuaikan Saat Eksekusi**
> - **Nama Firma & Data Awal**: Website akan menggunakan nama firma hukum contoh *"Dharma & Rekan Advocates"* (beserta 4 profil advokat, 6 bidang layanan hukum yang terinspirasi dari DNT Lawyers, dan artikel hukum awal) yang sepenuhnya siap dipakai dan dapat diubah kapan saja.
> - **Otorisasi Admin**: Akun Google pemilik proyek (`vincensiuselang@gmail.com`) akan didaftarkan sebagai admin utama secara otomatis dalam aturan keamanan database, sehingga Anda bisa langsung masuk dan mengelola artikel setelah Firebase diaktifkan.

---

## 1. Overview & Core Concept

- **What It Does**: Menghadirkan portal resmi firma hukum yang menampilkan kredibilitas korporasi dan litigasi—mulai dari layanan praktik hukum, profil lengkap advokat, hingga publikasi wawasan hukum—sekaligus menyediakan panel admin terintegrasi untuk menulis, menyunting, menerbitkan sebagai draf/terbit, dan menghapus artikel tanpa perlu menyentuh kode.
- **Target Audience / Persona**:
  - **Calon Klien Korporasi & Individu**: Membutuhkan informasi layanan hukum yang jelas, profil pengacara yang kredibel, artikel analisis hukum terkini, dan jalur konsultasi langsung.
  - **Pengelola / Tim Hukum Firma (Admin)**: Membutuhkan ruang kerja editorial yang bersih dan aman untuk memublikasikan artikel hukum baru, memperbarui regulasi pada artikel lama, atau menghapus artikel.
- **Key Value**: Menggabungkan citra firma hukum papan atas yang terpercaya (ala DNT Lawyers) dengan CMS artikel berbasis cloud yang langsung aktif, aman oleh aturan keamanan database, dan mudah digunakan.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **Alur Pengunjung Publik (Membaca Layanan, Profil & Artikel)**
   - **Beranda & Hero**: Pengunjung disambut judul berwibawa dengan latar visual ruang firma hukum modern, ringkasan posisi firma (Litigasi & Korporasi), satu tombol utama *Jadwalkan Konsultasi*, serta strip kredibilitas (tahun pengalaman, cakupan perkara, kantor perwakilan).
   - **Eksplorasi Layanan Hukum**: Pengunjung menelusuri 6 bidang praktik bernomor (`01.` hingga `06.`) yang mengadopsi fokus praktik DNT Lawyers (Litigasi & Penyelesaian Sengketa, Arbitrase, Korporasi & Investasi, Ketenagakerjaan & Imigrasi, Properti & Pertanahan, serta Hukum Siber & Perbankan). Mengklik kartu layanan membuka panel detail ruang lingkup penanganan dan tautan ke artikel terkait.
   - **Profil Tim Pengacara**: Pengunjung melihat jajaran *Managing Partner* dan *Senior Associate* dengan potret editorial, gelar profesi, serta jendela detail riwayat pendidikan, izin advokat, dan fokus perkara.
   - **Membaca Artikel Hukum**: Di bagian *Artikel & Wawasan Hukum*, pengunjung dapat mencari kata kunci, memfilter berdasarkan kategori, lalu mengklik artikel mana saja untuk membuka tampilan baca penuh (*Article Reader*) dengan tipografi artikel yang nyaman, tanggal terbit, estimasi waktu baca, dan daftar artikel terkait.
   - **Pengiriman Konsultasi**: Pengunjung mengisi formulir konsultasi tervalidasi (nama, email, nomor kontak, topik hukum, uraian singkat) dan menerima konfirmasi instan di layar.

2. **Alur Admin (Login, Buat, Edit, Hapus Artikel)**
   - **Masuk Portal Admin**: Admin menekan tombol *Kelola Artikel* pada bilah bagian artikel (atau tautan footer) untuk membuka ruang manajemen editorial, lalu masuk menggunakan Google Sign-In.
   - **Dashboard Artikel**: Admin melihat seluruh artikel (baik yang berstatus *Terbit* maupun *Draf*) lengkap dengan pencarian dan filter status, serta tombol *Buat Artikel Baru* dan opsi untuk mengisi artikel contoh awal ke database cloud bila koleksi masih kosong.
   - **Buat & Edit Artikel**: Formulir editor menyediakan kolom Judul, *Slug* otomatis, Kategori Hukum, Penulis (terhubung ke daftar pengacara), Ringkasan, pilihan ilustrasi sampul, konten artikel berformat paragraf/Markdown dengan mode pratinjau langsung (*Live Preview*), serta pilihan status (*Draf* atau *Terbit*).
   - **Hapus Artikel**: Menekan tombol *Hapus* memunculkan dialog konfirmasi di dalam aplikasi (bukan popup bawaan browser) sebelum menghapus dokumen secara permanen dari Firestore.

### Visual Identity & Theme

- **Aesthetic Direction**: *Editorial Legal Heritage* — berwibawa, tenang, terstruktur, dan berkelas seperti biro hukum korporasi dan litigasi terkemuka.
- **Color Palette & Mood (Disiplin 60-30-10)**:
  - **60% Kanvas Netral Hangat**: Gading lembut (`--background: #FBF9F5`) dan krem kertas tipis (`--surface-alt: #F4EFE6`) untuk kenyamanan membaca artikel panjang.
  - **30% Struktur & Kontras Utama**: Navy klasik mendalam (`--primary: #0F1D36`) untuk hero, blok penekanan, footer, dan tipografi utama (`--foreground: #121A29`), dipisahkan dengan garis rambut halus (`#E2DACB`) tanpa penumpukan kartu bersarang.
  - **10% Aksen Fokus**: Emas hangat terukur (`--accent: #B58D3D`, hover `#9C772E`) hanya pada titik aksi utama, indikator tab aktif, dan garis aksen tipografi halus.
- **Typography & Hierarchy**:
  - **Display & Judul Artikel**: `Playfair Display` (serif editorial berkarakter tegas dan klasik) dengan pembatasan lebar baris dan `text-wrap: balance` agar judul tidak menyisakan satu kata yatim.
  - **Teks Isi & Kontrol UI**: `Plus Jakarta Sans` (bersih, modern, sangat mudah dibaca untuk prosa Bahasa Indonesia) pada ukuran `15px–16px` dan jarak baris `1.65`.
  - **Angka & Tanggal**: `tabular-nums` untuk konsistensi kolom tabel admin, nomor layanan (`01.`–`06.`), dan metadata tanggal/durasi baca.
- **Component Styling & Anti-Slop Discipline**:
  - *Top Bar 3-Zona*: Satu kata merek di kiri (`Dharma & Rekan`), 4–5 tautan navigasi satu baris di tengah (`Beranda`, `Layanan`, `Pengacara`, `Artikel`, `Konsultasi`), dan tepat 1 tombol aksi utama di kanan (`Konsultasi`).
  - *Metadata Tanpa Kapsul (Zero-Pill)*: Kategori, tanggal terbit, dan estimasi waktu baca ditampilkan sebagai teks bersih dipisahkan tanda titik tengah (`·`), bukan kotak kapsul berwarna-warni.
  - *Aset Visual Terkurasi*: Potret hero firma hukum dan potret pengacara dibuat khusus dengan `generate_image` dalam satu batch terukur, dilengkapi kontainer fallback bergaya editorial jika gambar gagal dimuat.

### Interactive Feedback & Motion

- Transisi antar tab kategori, pembukaan detail layanan, modal profil pengacara, dan perpindahan ke mode baca/editor menggunakan kurva halus berdurasi singkat (`150ms–200ms`) pada properti `opacity` dan `transform` saja.
- Umpan balik penuh untuk proses muat data (*loading skeleton*), kondisi kosong (*empty state*), kesalahan izin/jaringan, serta notifikasi toast non-intrusif saat artikel berhasil disimpan, diperbarui, diterbitkan, atau dihapus.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: Pemisahan Halaman Publik & Workspace Admin Artikel dalam Satu Aplikasi Responsif**
  - *Chosen Approach*: Aplikasi berjalan sebagai SPA terpadu dengan pergantian tampilan mulus antara halaman firma publik, tampilan baca artikel penuh, dan workspace admin CMS yang diakses melalui tombol *Kelola Artikel*.
  - *Why*: Pengunjung tidak terganggu oleh tombol admin yang bertebaran di halaman utama, namun admin tetap bisa berpindah dari mode editor ke pratinjau pembaca dalam hitungan milidetik tanpa berpindah domain.
  - *Alternatives Considered*: Memisahkan aplikasi admin ke proyek terpisah (lebih rumit untuk dikelola dan menyulitkan pratinjau langsung) atau menaruh tombol edit di kartu beranda publik (mengurangi wibawa visual firma hukum).

- **Decision 2: Penyimpanan Artikel & Konsultasi di Cloud (Firebase Firestore) + Google Sign-In**
  - *Chosen Approach*: Koleksi `articles` untuk penyimpanan artikel (dengan status `published` dan `draft`), koleksi `admins` + pencocokan email admin terverifikasi pada `firestore.rules`, serta koleksi `consultations` untuk pesan konsultasi klien.
  - *Why*: Memenuhi kebutuhan penyimpanan cloud persisten lintas perangkat sekaligus menjamin integritas dan keamanan data—pengunjung publik hanya bisa membaca artikel berstatus `published` dan mengirim konsultasi, sedangkan operasi tulis/edit/hapus artikel dikunci di tingkat aturan keamanan server Firebase.
  - *Alternatives Considered*: Penyimpanan lokal browser (`localStorage`) ditolak karena data tidak tersimpan di cloud dan tidak dapat dibaca oleh pengunjung lain; login username/password kustom tanpa Firebase ditolak demi keamanan kredensial standar industri.

- **Decision 3: Artikel Contoh Awal untuk Pengalaman Pertama yang Langsung Hidup**
  - *Chosen Approach*: Saat aplikasi pertama kali dibuka dan koleksi Firestore masih kosong, pengunjung publik tetap melihat artikel contoh hukum Indonesia berkualitas (terinspirasi topik DNT Lawyers seperti hukum korporasi PT PMA, KUHP baru, ketenagakerjaan, dan UU PDP), sementara admin yang login memiliki tombol satu klik untuk menyinkronkan artikel contoh tersebut ke Firestore agar bisa langsung diedit atau dihapus.
  - *Why*: Menghindari layar kosong saat website pertama kali ditinjau sebelum admin membuat artikel pertamanya, tanpa menulis data secara paksa tanpa izin ke database.
  - *Alternatives Considered*: Menampilkan halaman kosong total sampai admin login dan mengetik manual (pengalaman awal terasa kurang meyakinkan).

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                        Browser Client (React + Vite)                    │
│                                                                         │
│  ┌──────────────────────────┐        ┌───────────────────────────────┐  │
│  │  FirebaseProvider        │        │  TopNavigationBar (3-Zone)    │  │
│  │  - Auth State Listener   │        │  Brand ─ Nav Links ─ CTA      │  │
│  │  - Firestore Connection  │        └───────────────────────────────┘  │
│  └────────────┬─────────────┘                        │                  │
│               │                                      ▼                  │
│               │         ┌────────────────────────────────────────────┐  │
│               │         │            App View Controller             │  │
│               │         ├──────────────┬──────────────┬──────────────┤  │
│               │         │ Public Home  │ Article      │ Admin CMS    │  │
│               │         │ - Hero       │ Reader       │ - Auth Gate  │  │
│               │         │ - Layanan    │ - Full Prose │ - List/Table │  │
│               │         │ - Pengacara  │ - Related    │ - Create/Edit│  │
│               │         │ - Artikel    │   Articles   │ - Delete     │  │
│               │         │ - Konsultasi │              │ - Konsultasi │  │
│               │         └──────┬───────┴──────┬───────┴──────┬───────┘  │
│               │                │              │              │          │
└───────────────┼────────────────┼──────────────┼──────────────┼──────────┘
                │                │              │              │
                ▼                ▼              ▼              ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                 Firebase Cloud Platform (Auth + Firestore)              │
│                                                                         │
│  ┌─────────────────────┐      ┌──────────────────────────────────────┐  │
│  │ Firebase Auth       │      │ Cloud Firestore + Security Rules     │  │
│  │ - Google Sign-In    │─────▶│ - /articles/{articleId}              │  │
│  │   (signInWithPopup) │      │   (public read if published;         │  │
│  └─────────────────────┘      │    admin-only CRUD & draft read)     │  │
│                               │ - /consultations/{consultationId}    │  │
│                               │   (public create; admin-only read)   │  │
│                               │ - /admins/{uid}                      │  │
│                               │   (admin verification registry)      │  │
│                               └──────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

1. **Entitas `Article` (`/articles/{articleId}`)**
   - `title`: Judul artikel (string, wajib, maks 180 karakter)
   - `slug`: Identitas URL ramah baca (string, unik/tervalidasi pola alfanumerik-tanda hubung)
   - `category`: Kategori praktik hukum (`Korporasi & Investasi` | `Litigasi & Pidana` | `Arbitrase` | `Ketenagakerjaan` | `Pertanahan & Properti` | `Hukum Siber & Data`)
   - `excerpt`: Ringkasan singkat 1–2 kalimat untuk kartu artikel (string, maks 320 karakter)
   - `content`: Isi lengkap artikel dalam format paragraf terstruktur / Markdown sederhana (string, maks 25.000 karakter)
   - `authorName` & `authorRole`: Nama pengacara penulis dan jabatannya (string)
   - `coverPreset`: Pilihan sampul editorial atau URL gambar tervalidasi
   - `readingTimeMinutes`: Estimasi durasi baca dalam menit (number)
   - `status`: Status publikasi (`draft` | `published`)
   - `authorUid`: UID admin pembuat artikel (`request.auth.uid`)
   - `createdAt` & `updatedAt`: Timestamp pembuatan dan pembaruan terakhir

2. **Entitas `Consultation` (`/consultations/{consultationId}`)**
   - `fullName`, `email`, `phone`, `practiceArea`, `message`, `createdAt`, `status` (`new` | `reviewed`)
   - Pengunjung dapat mengirim permintaan konsultasi; hanya admin yang dapat membaca daftar konsultasi masuk dan menandai status peninjauan di portal admin.

3. **Entitas `AdminRegistry` (`/admins/{uid}`)**
   - Menyimpan daftar UID admin tambahan yang disetujui oleh super-admin, melengkapi pengecekan email admin utama pada `firestore.rules`.

### Interactive Component & State Mapping

- **Pencarian & Filter Kategori Artikel**: Mengubah state filter dan query pencarian secara lokal terhadap daftar artikel `published` yang sudah tersinkronisasi dari Firestore, menampilkan jumlah hasil dan empty state yang jelas bila tidak ada kecocokan.
- **Pembuka Detail Layanan & Profil Pengacara**: Memilih item layanan atau kartu advokat membuka panel/modal informatif dengan transisi cepat dan tombol akses ke penutupan keyboard (`Escape`).
- **Admin CMS Form (Create / Edit / Delete)**:
  - *Create*: Mengisi form kosong, memvalidasi panjang karakter sesuai skema `firebase-blueprint.json` sebelum mengirim ke Firestore, lalu menampilkan toast sukses dan memperbarui daftar artikel secara otomatis melalui listener `onSnapshot`.
  - *Edit*: Memuat data artikel terpilih ke editor yang sama, menjaga field imutabel (`authorUid`, `createdAt`), dan memperbarui `updatedAt` serta isi artikel ke Firestore.
  - *Delete*: Membuka modal konfirmasi khusus di UI; setelah dikonfirmasi, menjalankan penghapusan dokumen di Firestore dengan penanganan error terstruktur (`handleFirestoreError`).
- **Resiliensi & Keamanan Aturan Firestore**: Semua skema akan didefinisikan di `firebase-blueprint.json`, divalidasi dengan ESLint keamanan aturan Firestore, dan diuji terhadap akses tidak sah (misal: non-admin mencoba membuat/mengedit/menghapus artikel atau membaca draf dan data konsultasi klien).
