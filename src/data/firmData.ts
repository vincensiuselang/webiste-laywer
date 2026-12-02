import {
  Article,
  LawyerProfile,
  OfficeLocation,
  PracticeArea,
} from '../types/legal';

export const HERO_CHAMBER_IMAGE =
  '/src/assets/images/hero_law_chamber_1795947519094.webp';

export const EDITORIAL_COVER_IMAGE =
  '/src/assets/images/legal_editorial_cover_1795947521107.webp';

// TODO: Ganti ke nomor WhatsApp aktif milik firma sebelum go-live.
// Nomor di bawah ini diambil dari telepon Kantor Pusat (OFFICES[0].phone)
// yang formatnya landline — belum tentu terdaftar di WhatsApp.
export const WHATSAPP_NUMBER = '622150884920';
export const WHATSAPP_DEFAULT_MESSAGE =
  'Halo, saya ingin menjadwalkan konsultasi hukum dengan Bungaran Samosir.';

export const FIRM_METRICS = [
  {
    value: '16+ Tahun',
    label: 'Pengalaman Praktik Litigasi & Korporasi',
  },
  {
    value: '480+ Perkara',
    label: 'Sengketa Bisnis & Pidana Ditangani',
  },
  {
    value: '3 Kota Utama',
    label: 'Kantor Layanan Jakarta, Makassar & Bali',
  },
  {
    value: '100% Terlisensi',
    label: 'Tim Advokat Anggota Resmi PERADI',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: '01',
    id: 'litigasi-penyelesaian-sengketa',
    title: 'Litigasi & Penyelesaian Sengketa',
    categoryLink: 'Litigasi & Pidana',
    summary:
      'Pendampingan strategis dan pembelaan hukum di seluruh tingkat peradilan serta lembaga penegak hukum untuk perkara pidana korporasi maupun sengketa perdata kompleks.',
    scope: [
      'Pendampingan pemeriksaan di Kepolisian, Kejaksaan Agung, dan KPK',
      'Gugatan perdata wanprestasi, perbuatan melawan hukum, dan sengketa pemegang saham',
      'Upaya hukum banding, kasasi, hingga peninjauan kembali di Mahkamah Agung',
      'Audit risiko pidana korporasi dan strategi praperadilan',
    ],
    highlightMetric: 'Penanganan perkara perdata dan pidana berprofil tinggi lintas yurisdiksi Indonesia',
  },
  {
    number: '02',
    id: 'arbitrase-mediasi',
    title: 'Arbitrase & Mediasi Bisnis',
    categoryLink: 'Arbitrase',
    summary:
      'Representasi klien nasional dan multinasional dalam penyelesaian sengketa komersial di luar pengadilan secara rahasia, efisien, dan mengikat.',
    scope: [
      'Perwakilan sengketa konstruksi, energi, dan joint venture di BANI',
      'Koordinasi arbitrase komersial internasional sesuai aturan SIAC dan ICC',
      'Permohonan eksekusi maupun pembatalan putusan arbitrase',
      'Negosiasi dan mediasi terstruktur sebelum sengketa berlanjut ke persidangan',
    ],
    highlightMetric: 'Fokus pada penyelesaian sengketa komersial bernilai besar dengan kerahasiaan penuh',
  },
  {
    number: '03',
    id: 'hukum-korporasi-investasi',
    title: 'Hukum Korporasi & Investasi',
    categoryLink: 'Korporasi & Investasi',
    summary:
      'Layanan penasihatan hukum menyeluruh bagi perusahaan terbuka, perseroan tertutup, dan investor asing dalam menjalankan ekspansi usaha di Indonesia.',
    scope: [
      'Pendirian PT dan PT PMA serta pemenuhan perizinan OSS RBA',
      'Penyusunan dan peninjauan perjanjian komersial, SHA, dan kontrak kemitraan',
      'Uji tuntas hukum (legal due diligence) untuk aksi merger dan akuisisi',
      'Pendampingan tata kelola perusahaan (GCG) dan kepatuhan regulasi sektoral',
    ],
    highlightMetric: 'Solusi korporasi terukur untuk melindungi struktur kepemilikan dan kepastian investasi',
  },
  {
    number: '04',
    id: 'ketenagakerjaan-imigrasi',
    title: 'Ketenagakerjaan & Imigrasi',
    categoryLink: 'Ketenagakerjaan',
    summary:
      'Penyusunan kerangka hubungan industrial yang selaras dengan hukum ketenagakerjaan terkini serta pendampingan perizinan tenaga kerja asing.',
    scope: [
      'Penyusunan Perjanjian Kerja (PKWT/PKWTT) dan Peraturan Perusahaan',
      'Pendampingan bipartit, mediasi Disnaker, hingga Pengadilan Hubungan Industrial',
      'Restrukturisasi organisasi dan penyelesaian pemutusan hubungan kerja yang patuh hukum',
      'Pengurusan RPTKA, KITAS/KITAP, dan kepatuhan keimigrasian bagi ekspatriat',
    ],
    highlightMetric: 'Mencegah perselisihan hubungan industrial melalui kebijakan ketenagakerjaan yang presisi',
  },
  {
    number: '05',
    id: 'pertanahan-properti-lingkungan',
    title: 'Pertanahan, Properti & Lingkungan',
    categoryLink: 'Pertanahan & Properti',
    summary:
      'Verifikasi legalitas lahan strategis, penyelesaian konflik agraria, serta pemenuhan kepatuhan tata ruang dan regulasi lingkungan hidup.',
    scope: [
      'Pemeriksaan keabsahan sertifikat hak atas tanah dan riwayat penguasaan lahan',
      'Litigasi sengketa kepemilikan tanah di Pengadilan Negeri dan PTUN',
      'Penyusunan perjanjian jual beli, sewa jangka panjang, dan pengembangan kawasan',
      'Pendampingan kepatuhan AMDAL, UKL-UPL, dan tata kelola sumber daya alam',
    ],
    highlightMetric: 'Pengamanan aset properti dan proyek infrastruktur dari risiko sengketa agraria',
  },
  {
    number: '06',
    id: 'hukum-siber-data-perbankan',
    title: 'Hukum Siber, Data & Perbankan',
    categoryLink: 'Hukum Siber & Data',
    summary:
      'Pendampingan kepatuhan Undang-Undang Pelindungan Data Pribadi (UU PDP), transaksi keuangan digital, serta penyelesaian kredit bermasalah dan kepailitan.',
    scope: [
      'Audit kepatuhan UU PDP dan penyusunan kebijakan tata kelola data perusahaan',
      'Penanganan insiden kebocoran data, kejahatan siber, dan sengketa niaga elektronik',
      'Penyelesaian PKPU, kepailitan, dan restrukturisasi utang komersial',
      'Kepatuhan regulasi OJK dan Bank Indonesia untuk entitas keuangan',
    ],
    highlightMetric: 'Menjaga ketahanan hukum bisnis digital dan institusi pembiayaan di era regulasi baru',
  },
];

export const LAWYERS: LawyerProfile[] = [
  {
    id: 'bima-dharmawan',
    name: 'Bima Dharmawan, S.H., M.H.',
    role: 'Managing Partner',
    specialty: 'Litigasi Pidana Korporasi & Sengketa Bisnis',
    imagePath: '/src/assets/images/lawyer_partner_bima_1795947519894.webp',
    barAdmission: 'Advokat PERADI sejak 2009 · Kurator & Pengurus AKPI',
    education: [
      'Magister Hukum (M.H.), Universitas Indonesia',
      'Sarjana Hukum (S.H.), Universitas Sumatera Utara',
    ],
    bio: 'Memimpin divisi litigasi dengan pengalaman lebih dari 16 tahun mewakili direksi perusahaan, BUMN, dan klien korporasi dalam perkara pidana ekonomi, kepailitan, serta sengketa pemegang saham strategis.',
    languages: 'Bahasa Indonesia, Bahasa Inggris',
    notableExperience: [
      'Memimpin tim pembelaan dalam perkara pidana korporasi sektor energi dan pertambangan.',
      'Mewakili konsorsium infrastruktur dalam sengketa wanprestasi bernilai ratusan miliar rupiah.',
      'Penasihat hukum tetap bagi sejumlah grup perusahaan manufaktur dan logistik nasional.',
    ],
  },
  {
    id: 'ratri-kusumawati',
    name: 'Ratri Kusumawati, S.H., LL.M.',
    role: 'Senior Partner',
    specialty: 'Hukum Korporasi, PMA & Arbitrase Internasional',
    imagePath: '/src/assets/images/lawyer_partner_ratri_1795947518530.webp',
    barAdmission: 'Advokat PERADI · Arbiter Terdaftar & Konsultan Hukum Pasar Modal',
    education: [
      'Master of Laws (LL.M.), National University of Singapore',
      'Sarjana Hukum (S.H.), Universitas Gadjah Mada',
    ],
    bio: 'Berfokus pada transaksi korporasi lintas batas, pendirian penanaman modal asing (PT PMA), aksi merger dan akuisisi, serta arbitrase komersial di bawah naungan BANI maupun SIAC.',
    languages: 'Bahasa Indonesia, Bahasa Inggris',
    notableExperience: [
      'Menangani uji tuntas dan akuisisi perusahaan teknologi finansial senilai USD 45 juta.',
      'Ko-kuasa hukum dalam proses arbitrase komersial internasional di Singapura.',
      'Menyusun kerangka perjanjian pemegang saham bagi proyek energi terbarukan di Bali dan Sulawesi.',
    ],
  },
  {
    id: 'hendra-tampubolon',
    name: 'Hendra Tampubolon, S.H., M.H.',
    role: 'Partner',
    specialty: 'Litigasi Perdata, PKPU & Tata Usaha Negara',
    imagePath: '/src/assets/images/lawyer_partner_hendra_1795947519493.webp',
    barAdmission: 'Advokat PERADI · Spesialis Litigasi Komersial & PTUN',
    education: [
      'Magister Hukum Bisnis (M.H.), Universitas Padjadjaran',
      'Sarjana Hukum (S.H.), Universitas Airlangga',
    ],
    bio: 'Dikenal dengan pendekatan analisis yuridis yang tajam dalam menyusun strategi gugatan perdata, pembatalan keputusan tata usaha negara, serta restrukturisasi utang melalui skema PKPU.',
    languages: 'Bahasa Indonesia, Bahasa Inggris',
    notableExperience: [
      'Memenangkan sengketa pembatalan izin usaha strategis di Pengadilan Tata Usaha Negara.',
      'Mewakili kreditur sindikasi dalam proses PKPU perusahaan properti komersial.',
      'Aktif menjadi pembicara seminar hukum acara perdata dan eksekusi jaminan kebendaan.',
    ],
  },
  {
    id: 'nadia-pramesti',
    name: 'Nadia Pramesti, S.H., M.Kn.',
    role: 'Senior Associate',
    specialty: 'Pertanahan, Ketenagakerjaan & Pelindungan Data',
    imagePath: '/src/assets/images/lawyer_associate_nadia_1795947520166.webp',
    barAdmission: 'Advokat PERADI · Praktisi Bersertifikat Pelindungan Data Pribadi',
    education: [
      'Magister Kenotariatan (M.Kn.), Universitas Indonesia',
      'Sarjana Hukum (S.H.), Universitas Diponegoro',
    ],
    bio: 'Menggabungkan ketelitian hukum pertanahan dan kenotariatan dengan keahlian regulasi ketenagakerjaan modern serta implementasi kepatuhan Undang-Undang Pelindungan Data Pribadi.',
    languages: 'Bahasa Indonesia, Bahasa Inggris',
    notableExperience: [
      'Menjalankan audit legalitas lahan komersial dan kawasan pariwisata di Bali dan Jakarta.',
      'Menyusun kebijakan privasi dan kerangka DPO bagi perusahaan rintisan dan perbankan digital.',
      'Mewakili manajemen perusahaan dalam mediasi serta persidangan hubungan industrial.',
    ],
  },
];

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Jakarta Selatan',
    label: 'Kantor Pusat',
    address:
      'Gedung Graha Nusantara Lantai 14, Jl. Jend. Sudirman Kav. 52–53, SCBD, Jakarta Selatan 12190',
    phone: '+62 21 5088 4920',
    email: 'sekretariat@bungaransamosir.id',
    hours: 'Senin – Jumat, 08.30 – 17.30 WIB',
  },
  {
    city: 'Makassar',
    label: 'Kantor Wilayah Timur',
    address:
      'Menara Bosowa Lantai 9, Jl. Jend. Sudirman No. 5, Kota Makassar, Sulawesi Selatan 90115',
    phone: '+62 411 891 2040',
    email: 'makassar@bungaransamosir.id',
    hours: 'Senin – Jumat, 08.30 – 17.30 WITA',
  },
  {
    city: 'Denpasar, Bali',
    label: 'Kantor Perwakilan',
    address:
      'Jalan Sunset Road No. 89B, Seminyak, Kec. Kuta, Kabupaten Badung, Bali 80361',
    phone: '+62 361 475 8810',
    email: 'bali@bungaransamosir.id',
    hours: 'Senin – Jumat, 09.00 – 17.30 WITA',
  },
];

export const SEED_ARTICLES: Omit<Article, 'id'>[] = [
  {
    title: 'Tanggung Jawab Pidana Korporasi dalam Pemberlakuan KUHP Nasional Terbaru',
    slug: 'tanggung-jawab-pidana-korporasi-kuhp-nasional',
    category: 'Litigasi & Pidana',
    excerpt:
      'Pembaruan hukum pidana Indonesia memperluas cakupan subjek korporasi beserta pengurusnya. Simak langkah mitigasi kepatuhan yang wajib diterapkan perusahaan.',
    content: `Pemberlakuan Undang-Undang Nomor 1 Tahun 2023 tentang Kitab Undang-Undang Hukum Pidana (KUHP Nasional) membawa perubahan mendasar terhadap kedudukan korporasi sebagai subjek tindak pidana di Indonesia. Jika sebelumnya pertanggungjawaban pidana korporasi tersebar dalam undang-undang sektoral seperti tindak pidana korupsi, lingkungan hidup, dan pencucian uang, kini prinsip tersebut dikodifikasikan secara tegas di dalam aturan induk hukum pidana nasional.

Pasal 45 hingga Pasal 50 KUHP Nasional mengatur bahwa tindak pidana dapat dilakukan oleh korporasi apabila perbuatan tersebut dilakukan oleh pengurus yang memiliki kedudukan fungsional dalam struktur organisasi, ataupun oleh pihak lain berdasarkan hubungan kerja dan mandat korporasi, sepanjang tindakan tersebut termasuk dalam lingkup usaha korporasi dan menguntungkan korporasi secara melawan hukum.

Dampak Langsung bagi Direksi dan Pengurus

Salah satu risiko paling krusial yang perlu dicermati oleh pimpinan perusahaan adalah pertanggungjawaban kumulatif atau alternatif. Artinya, penuntutan pidana dapat dijatuhkan kepada korporasi saja, kepada pengurus yang memberi perintah atau mengendalikan perbuatan tersebut, atau kepada kedua-duanya secara bersamaan. Selain pidana denda yang nilainya jauh lebih tinggi, hakim juga berwenang menjatuhkan pidana tambahan berupa pengumuman putusan hakim, pembekuan sebagian kegiatan usaha, hingga pencabutan izin usaha.

Langkah Mitigasi dan Tata Kelola Perusahaan

Untuk meminimalkan eksposur pidana korporasi, setiap badan usaha perlu membangun pembuktian objektif bahwa manajemen telah mengambil langkah pencegahan yang patut:

1. Menyusun Pedoman Kepatuhan Anti-Penyuapan dan Kode Etik yang terdokumentasi secara tertulis serta ditandatangani seluruh jajaran direksi dan karyawan.
2. Menerapkan pemisahan wewenang persetujuan transaksi finansial dan pengadaan guna mencegah penyalahgunaan mandat oleh individu tertentu.
3. Melakukan audit hukum berkala terhadap perizinan operasional, kewajiban perpajakan, serta kontrak pihak ketiga.
4. Menyiapkan protokol respons cepat apabila terjadi pemanggilan klarifikasi atau penyidikan oleh aparat penegak hukum.

Dengan sistem tata kelola yang terdokumentasi rapi, perusahaan memiliki posisi hukum yang jauh lebih kuat dalam membuktikan bahwa tindakan menyimpang merupakan perbuatan pribadi oknum dan bukan kebijakan korporasi.`,
    authorName: 'Bima Dharmawan, S.H., M.H.',
    authorRole: 'Managing Partner',
    coverPreset: 'editorial-desk',
    readingTimeMinutes: 5,
    status: 'published',
    authorUid: 'seed-admin',
    createdAt: '2026-11-18T09:00:00.000Z',
    updatedAt: '2026-11-18T09:00:00.000Z',
    isSeedFallback: true,
  },
  {
    title: 'Ketentuan Investasi Minimum PT PMA dan Penataan Modal Melalui OSS RBA',
    slug: 'ketentuan-investasi-minimum-pt-pma-oss-rba',
    category: 'Korporasi & Investasi',
    excerpt:
      'Memahami batasan nilai investasi di atas Rp10 miliar per KBLI serta kewajiban pemenuhan modal disetor bagi investor asing di Indonesia.',
    content: `Investor asing yang mendirikan Perseroan Terbatas Penanaman Modal Asing (PT PMA) di Indonesia wajib mematuhi klasifikasi usaha besar sebagaimana diatur dalam Peraturan BKPM tentang pedoman dan tata cara perizinan berusaha berbasis risiko. Ketentuan utama yang kerap menjadi pertanyaan pelaku usaha adalah batasan total nilai investasi dan modal ditempatkan atau disetor.

Berdasarkan regulasi penanaman modal yang berlaku, setiap PT PMA wajib memiliki total nilai investasi lebih besar dari Rp10.000.000.000 (sepuluh miliar rupiah) di luar nilai tanah dan bangunan, untuk setiap bidang usaha lima digit KBLI per lokasi proyek. Adapun nilai modal ditempatkan dan modal disetor minimal ditetapkan sebesar Rp10.000.000.000, kecuali ditentukan lain oleh peraturan sektoral seperti perbankan atau jasa keuangan khusus.

Kesalahan Umum dalam Strukturisasi KBLI

Banyak pendirian PT PMA mengalami hambatan saat verifikasi Laporan Kegiatan Penanaman Modal (LKPM) karena memilih terlalu banyak kode KBLI sekaligus tanpa memperhitungkan kelipatan nilai investasi per bidang usaha. Apabila satu perusahaan mencantumkan tiga kode KBLI utama yang tidak termasuk pengecualian penggabungan, maka komitmen investasi di sistem OSS RBA akan dihitung secara terpisah untuk masing-masing KBLI.

Rekomendasi Praktis sebelum Pendirian

Sebelum menandatangani akta pendirian di hadapan notaris, investor disarankan untuk:
1. Memastikan bidang usaha terbuka 100% untuk modal asing atau memiliki batasan kepemilikan saham tertentu sesuai Daftar Positif Investasi (Perpres Bidang Usaha Penanaman Modal).
2. Memilih kode KBLI secara fokus sesuai model bisnis inti pada tahap awal operasi.
3. Menyiapkan perjanjian pemegang saham (Shareholders Agreement) yang secara jelas mengatur mekanisme Rapat Umum Pemegang Saham, hak veto, serta tata cara penyelesaian kebuntuan (deadlock).`,
    authorName: 'Ratri Kusumawati, S.H., LL.M.',
    authorRole: 'Senior Partner',
    coverPreset: 'chambers',
    readingTimeMinutes: 4,
    status: 'published',
    authorUid: 'seed-admin',
    createdAt: '2026-11-12T10:30:00.000Z',
    updatedAt: '2026-11-12T10:30:00.000Z',
    isSeedFallback: true,
  },
  {
    title: 'Kewajiban Pengendali Data Pribadi Berdasarkan UU Nomor 27 Tahun 2022 (UU PDP)',
    slug: 'kewajiban-pengendali-data-pribadi-uu-pdp',
    category: 'Hukum Siber & Data',
    excerpt:
      'Masa transisi UU PDP telah berakhir penuh. Ketahui kewajiban persetujuan eksplisit, penunjukan Data Protection Officer, dan batas waktu notifikasi kebocoran data.',
    content: `Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) telah berlaku efektif sepenuhnya dan membawa konsekuensi sanksi administratif maupun pidana yang signifikan bagi setiap perusahaan yang memproses data pelanggan, karyawan, maupun mitra bisnis.

UU PDP membedakan secara tegas antara data pribadi yang bersifat umum (seperti nama lengkap, jenis kelamin, kewarganegaraan) dan data pribadi yang bersifat spesifik (seperti data kesehatan, biometrik, catatan kejahatan, dan data keuangan pribadi). Pemrosesan data spesifik menuntut tingkat pengamanan teknis dan dasar pemrosesan hukum yang jauh lebih ketat.

Kewajiban Inti Pengendali Data

Setiap korporasi yang bertindak sebagai pengendali data wajib memenuhi beberapa pilar utama:
1. Dasar Pemrosesan yang Sah: Tidak lagi cukup hanya menyematkan klausul persetujuan umum yang tersembunyi. Persetujuan subjek data harus diberikan secara eksplisit, terpisah, dan mudah dipahami tujuannya.
2. Notifikasi Insiden Kebocoran Data: Apabila terjadi kegagalan pelindungan data pribadi, pengendali data wajib menyampaikan pemberitahuan tertulis paling lambat 3 x 24 jam kepada subjek data dan otoritas pelindungan data pribadi.
3. Penunjukan Pejabat Pelindung Data (DPO): Perusahaan yang melakukan pemrosesan data berskala besar atau memproses data spesifik secara sistematis wajib menunjuk pejabat khusus yang memahami hukum dan praktik keamanan data.

Sanksi administratif atas pelanggaran kepatuhan dapat mencapai denda hingga 2% dari pendapatan tahunan perusahaan. Oleh sebab itu, pemetaan aliran data (data mapping) dan pembaruan perjanjian pemrosesan data dengan vendor teknologi menjadi langkah mendesak yang tidak boleh ditunda.`,
    authorName: 'Nadia Pramesti, S.H., M.Kn.',
    authorRole: 'Senior Associate',
    coverPreset: 'navy-seal',
    readingTimeMinutes: 5,
    status: 'published',
    authorUid: 'seed-admin',
    createdAt: '2026-11-05T08:15:00.000Z',
    updatedAt: '2026-11-05T08:15:00.000Z',
    isSeedFallback: true,
  },
  {
    title: 'Memilih Klausul Arbitrase BANI atau SIAC dalam Kontrak Komersial Lintas Batas',
    slug: 'memilih-klausul-arbitrase-bani-atau-siac',
    category: 'Arbitrase',
    excerpt:
      'Pertimbangan strategis menentukan forum arbitrase, kursi arbitrase (seat), bahasa persidangan, dan eksekusi putusan di pengadilan Indonesia.',
    content: `Dalam menyusun perjanjian kerja sama investasi, konstruksi, atau distribusi bernilai tinggi, pemilihan forum penyelesaian sengketa sering kali baru disadari urgensinya ketika perselisihan benar-benar terjadi. Kesalahan merumuskan klausul arbitrase—atau dikenal sebagai pathological arbitration clause—dapat membuat para pihak terjebak dalam sengketa kewenangan mengadili yang memakan waktu bertahun-tahun.

Perbandingan Praktis BANI dan SIAC

Badan Arbitrase Nasional Indonesia (BANI) umumnya menjadi pilihan tepat apabila seluruh pihak berdomisili di Indonesia, aset objek sengketa berada di dalam negeri, dan kontrak menggunakan hukum Indonesia serta Bahasa Indonesia. Biaya administrasi relatif lebih terukur dan proses permohonan eksekusi di Pengadilan Negeri setempat lebih lugas berdasarkan UU Nomor 30 Tahun 1999.

Sebaliknya, Singapore International Arbitration Centre (SIAC) sering dipilih dalam transaksi lintas negara karena netralitas forum, ketersediaan arbiter spesialis internasional, serta opsi prosedur dipercepat (expedited procedure). Namun, pihak yang memilih arbitrase asing tetap harus memperhitungkan proses pendaftaran dan permohonan eksekuatur di Pengadilan Negeri Jakarta Pusat apabila pihak yang kalah hanya memiliki aset di Indonesia.

Elemen Wajib dalam Klausul Arbitrase

Agar klausul arbitrase efektif dan tidak mudah digugat pembatalannya, pastikan kontrak memuat empat unsur pokok secara tegas: institusi arbitrase yang ditunjuk secara tepat, tempat kedudukan arbitrase (seat of arbitration), jumlah arbiter (tunggal atau majelis beranggotakan tiga orang), serta bahasa yang digunakan dalam persidangan.`,
    authorName: 'Ratri Kusumawati, S.H., LL.M.',
    authorRole: 'Senior Partner',
    coverPreset: 'ivory-brief',
    readingTimeMinutes: 4,
    status: 'published',
    authorUid: 'seed-admin',
    createdAt: '2026-10-28T11:00:00.000Z',
    updatedAt: '2026-10-28T11:00:00.000Z',
    isSeedFallback: true,
  },
  {
    title: 'Risiko Hukum Penggunaan Perjanjian Nominee atas Tanah Hak Milik di Indonesia',
    slug: 'risiko-hukum-perjanjian-nominee-tanah-hak-milik',
    category: 'Pertanahan & Properti',
    excerpt:
      'Undang-Undang Pokok Agraria melarang kepemilikan Hak Milik oleh warga negara asing. Mengapa struktur pinjam nama (nominee) berisiko batal demi hukum?',
    content: `Praktik perjanjian pinjam nama atau nominee arrangement masih kerap ditemukan dalam transaksi properti, khususnya di kawasan wisata dan komersial seperti Bali dan Jakarta, di mana pihak warga negara asing menggunakan nama warga negara Indonesia untuk membeli tanah berstatus Hak Milik (SHM).

Secara normatif, Pasal 21 dan Pasal 26 ayat (2) Undang-Undang Nomor 5 Tahun 1960 tentang Peraturan Dasar Pokok-Pokok Agraria (UUPA) secara tegas menetapkan bahwa hanya warga negara Indonesia yang dapat mempunyai Hak Milik atas tanah. Setiap jual beli, penukaran, atau perbuatan hukum lain yang dimaksudkan untuk memindahkan Hak Milik kepada orang asing adalah batal demi hukum, dan tanahnya jatuh kepada negara.

Mengapa Perjanjian Nominee Tidak Melindungi Investor?

Sebagian pihak mencoba menyiasati larangan tersebut melalui paket akta pengakuan utang, kuasa mutlak, dan perjanjian sewa jangka panjang. Namun dalam berbagai putusan Mahkamah Agung serta Surat Edaran Mahkamah Agung, perjanjian yang mengandung penyelundupan hukum terhadap larangan penguasaan Hak Milik dinyatakan tidak sah karena bertentangan dengan kausa yang halal menurut Pasal 1320 KUHPerdata.

Alternatif Struktur Hukum yang Sah

Bagi warga negara asing maupun entitas bisnis dengan kepemilikan modal asing yang ingin berinvestasi pada sektor properti di Indonesia secara aman, tersedia beberapa instrumen hukum yang diakui undang-undang:
1. Mendirikan PT PMA sesuai bidang usaha yang sah untuk memegang Hak Guna Bangunan (HGB) atau Hak Pakai.
2. Menggunakan hak pakai atas tanah negara atau di atas tanah Hak Milik melalui akta resmi di hadapan PPAT sesuai ketentuan Peraturan Pemerintah Nomor 18 Tahun 2021.
3. Menandatangani perjanjian sewa menyewa jangka panjang yang dicatatkan secara sah dengan syarat pelepasan hak yang jelas dan transparan.`,
    authorName: 'Hendra Tampubolon, S.H., M.H.',
    authorRole: 'Partner',
    coverPreset: 'editorial-desk',
    readingTimeMinutes: 5,
    status: 'published',
    authorUid: 'seed-admin',
    createdAt: '2026-10-19T14:20:00.000Z',
    updatedAt: '2026-10-19T14:20:00.000Z',
    isSeedFallback: true,
  },
];
