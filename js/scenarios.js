/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Scenarios: 24 Issues, 12 Approvals, 10 Invitations, 12 Activities,
   18 Warganet Posts, Missions, Badges & Levels
   ===================================================================== */
window.BolmutSim = window.BolmutSim || {};

BolmutSim.Scenarios = (function () {
  /* 24 Bolmut-Specific Issues across all 6 Kecamatans */
  const ISSUES = [
    // --- PINOGALUMAN ---
    {
      id: "iss_pino_abrasi",
      kecamatanId: "pinogaluman",
      desa: "Tanjung Sidupa",
      category: "darurat",
      title: "Abrasi Pantai Mengikis Jalan Desa",
      summary: "Gelombang pasang Laut Sulawesi menggerus bahu jalan pesisir sepanjang 120 meter menuju pemukiman nelayan.",
      recommendedOpd: "pupr",
      legalRef: "UU 24/2007 tentang Penanggulangan Bencana",
      mapOffset: { dx: -28, dy: -36 },
      inspectHint: "Kunjungan lapangan mengungkap tanggul batu kosong sementara paling cepat menahan gerusan sebelum proyek permanen.",
      choices: [
        { label: "Bangun bronjong & tanggul darurat bersama BPBD-PUPR", desc: "Penanganan cepat menahan ombak pasang dengan dana kas daerah.", days: 1, cost: 2.2, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 5, support: 9, sector: { lingkungan: 6, infrastruktur: 5 } } },
        { label: "Usulkan proyek tanggul permanen ke Balai Provinsi", desc: "Hemat anggaran daerah, tetapi warga menunggu kepastian berbulan-bulan.", days: 1, cost: 0.3, eff: { kepuasan: 1, kepercayaan: 2, stres: 2, support: 2, sector: { lingkungan: 2 } } },
        { label: "Relokasi sementara rumah warga rawan ke tanah desa", desc: "Aman bagi jiwa, namun memicu keberatan sebagian nelayan.", days: 1, cost: 1.4, eff: { kepuasan: 3, kepercayaan: 4, stres: 4, support: 4, sector: { lingkungan: 4, ketertiban: 2 } } },
        { label: "Minta masyarakat bergotong royong karung pasir", desc: "Murah namun tidak cukup kokoh saat ombak musim barat.", days: 0, cost: 0.1, eff: { kepuasan: -2, kepercayaan: -2, stres: 1, support: -3, sector: { lingkungan: -2 } } }
      ]
    },
    {
      id: "iss_pino_jembatan",
      kecamatanId: "pinogaluman",
      desa: "Buko",
      category: "layanan",
      title: "Jembatan Gantung Penghubung Sekolah Rusak",
      summary: "Papan jembatan gantung di atas sungai kecil lapuk sehingga pelajar harus memutar jauh saat hujan.",
      recommendedOpd: "pupr",
      legalRef: "UU 23/2014 Urusan Wajib Infrastruktur",
      mapOffset: { dx: 18, dy: 28 },
      inspectHint: "Perbaikan lantai kayu kelas I disertai pengawasan ketat Inspektorat jauh lebih hemat dan tahan lama.",
      choices: [
        { label: "Rehabilitasi cepat lantai & sling baja jembatan", desc: "Selesai dalam dua minggu dengan standar keselamatan anak sekolah.", days: 1, cost: 1.8, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 4, support: 8, sector: { pendidikan: 5, infrastruktur: 6 } } },
        { label: "Sediakan perahu penyeberangan sementara & rambu", desc: "Solusi antara sambil menunggu tender tahun depan.", days: 1, cost: 0.5, eff: { kepuasan: 3, kepercayaan: 2, stres: 3, support: 3, sector: { pendidikan: 2 } } },
        { label: "Dorong gunakan Dana Desa secara patungan", desc: "Ringankan APBD namun koordinasi antar-desa agak lambat.", days: 1, cost: 0.4, eff: { kepuasan: 2, kepercayaan: 3, stres: 3, support: 2, sector: { birokrasi: 2, infrastruktur: 2 } } },
        { label: "Tunda ke perubahan APBD akhir tahun", desc: "Hemat kas saat ini, tetapi dikeluhkan orang tua murid.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 0, support: -6, sector: { pendidikan: -3 } } }
      ]
    },
    {
      id: "iss_pino_es",
      kecamatanId: "pinogaluman",
      desa: "Dalapuli",
      category: "ekonomi",
      title: "Kelangkaan Es Balok bagi Nelayan",
      summary: "Hasil tangkapan ikan tongkol dan cakalang turun harga karena keterbatasan pendingin dan es balok lokal.",
      recommendedOpd: "perikanan",
      legalRef: "Perda Pengelolaan Perikanan Rakyat",
      mapOffset: { dx: -8, dy: -4 },
      inspectHint: "Kemitraan koperasi nelayan dengan BUMD Pangan memberi dampak harga paling stabil.",
      choices: [
        { label: "Operasikan cool box komunal lewat BUMD Pangan", desc: "Menjaga kesegaran ikan dan menaikkan nilai jual nelayan.", days: 1, cost: 2.0, best: true, eff: { kepuasan: 7, kepercayaan: 5, stres: 4, support: 8, sector: { perikanan: 8, ekonomi: 5 }, pad: 1.4 } },
        { label: "Subsidi distribusi es balok dari Kaidipang", desc: "Cepat membantu minggu ini namun biaya rutin terus berjalan.", days: 1, cost: 0.9, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 5, sector: { perikanan: 3 } } },
        { label: "Bentuk koperasi nelayan & pelatihan olahan ikan asap", desc: "Memberi nilai tambah jangka menengah.", days: 1, cost: 1.1, eff: { kepuasan: 5, kepercayaan: 4, stres: 3, support: 6, sector: { ekonomi: 5, perikanan: 4 } } },
        { label: "Biarkan pasar menentukan pasokan sendiri", desc: "Tanpa intervensi kas, namun keluhan nelayan meningkat.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -3, stres: 1, support: -5, sector: { perikanan: -3 } } }
      ]
    },
    {
      id: "iss_pino_stunting",
      kecamatanId: "pinogaluman",
      desa: "Tontulow",
      category: "sosial",
      title: "Lonjakan Kasus Stunting di 3 Desa Pesisir",
      summary: "Laporan Puskesmas menunjukkan balita kurang gizi meningkat akibat pola asuh dan akses air minum.",
      recommendedOpd: "dinkes",
      legalRef: "Perpres 72/2021 Percepatan Penurunan Stunting",
      mapOffset: { dx: 30, dy: -16 },
      inspectHint: "Menu ikan segar lokal & PMT ibu hamil di Posyandu terpadu langsung menekan angka risiko.",
      choices: [
        { label: "Gerakan gizi ikan lokal & audit Posyandu terpadu", desc: "Kolaborasi Dinkes, Perikanan, dan PKK desa.", days: 1, cost: 1.3, best: true, eff: { kepuasan: 7, kepercayaan: 7, stres: 4, support: 7, sector: { kesehatan: 8, pendidikan: 2 } } },
        { label: "Bagikan paket bantuan pangan kering serentak", desc: "Cepat disambut warga, meski tidak menyelesaikan edukasi gizi.", days: 1, cost: 1.0, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 5, sector: { kesehatan: 3 } } },
        { label: "Perketat pelaporan kader tanpa tambah anggaran", desc: "Data rapi, namun beban kader meningkat.", days: 0, cost: 0.1, eff: { kepuasan: -1, kepercayaan: 1, stres: 1, support: -1, sector: { birokrasi: 1 } } },
        { label: "Tunggu instruksi program provinsi", desc: "Lamban merespons masalah kesehatan dasar.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -5, stres: 0, support: -5, sector: { kesehatan: -4 } } }
      ]
    },

    // --- KAIDIPANG (BOROKO) ---
    {
      id: "iss_kai_rsud",
      kecamatanId: "kaidipang",
      desa: "Boroko",
      category: "layanan",
      title: "Antrean Panjang Poli & Obat Kosong di RSUD",
      summary: "Warga mengeluhkan antrean sejak subuh dan kekosongan sementara beberapa obat dasar di RSUD Boroko.",
      recommendedOpd: "dinkes",
      legalRef: "UU 17/2023 tentang Kesehatan",
      mapOffset: { dx: -44, dy: 52 },
      inspectHint: "Sidak manajemen farmasi + antrean digital mengurangi keluhan hingga separuh dalam sebulan.",
      choices: [
        { label: "Restock obat darurat & luncurkan antrean daring", desc: "Dinkes dan Diskominfo memperbaiki alur layanan segera.", days: 1, cost: 2.4, best: true, eff: { kepuasan: 9, kepercayaan: 7, stres: 5, support: 9, sector: { kesehatan: 9, birokrasi: 4 } } },
        { label: "Tambah jam operasional dokter jaga sementara", desc: "Mengurangi antrean, namun perlu tunjangan lembur.", days: 1, cost: 1.1, eff: { kepuasan: 5, kepercayaan: 4, stres: 3, support: 5, sector: { kesehatan: 5 } } },
        { label: "Buka posko pengaduan pasien di lobi RSUD", desc: "Transparan, tapi solusi fisik obat tetap menunggu.", days: 1, cost: 0.3, eff: { kepuasan: 2, kepercayaan: 3, stres: 2, support: 2, sector: { birokrasi: 2 } } },
        { label: "Minta direktur RSUD buat klarifikasi tertulis saja", desc: "Publik menilai pemerintah kurang responsif.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -6, stres: 2, support: -6, sector: { kesehatan: -4 } } }
      ]
    },
    {
      id: "iss_kai_batupinagut",
      kecamatanId: "kaidipang",
      desa: "Boroko Utara",
      category: "ekonomi",
      title: "Penataan Sampah & Parkir Pantai Batu Pinagut",
      summary: "Wisatawan akhir pekan membeludak, namun sampah plastik dan parkir liar mulai mengganggu citra ikon Bolmut.",
      recommendedOpd: "dispar",
      legalRef: "Perda Retribusi Pariwisata & Kebersihan",
      mapOffset: { dx: -32, dy: -32 },
      inspectHint: "Menata lapak UMKM resmi dengan tiket parkir elektronik menaikkan PAD sekaligus kebersihan.",
      choices: [
        { label: "Tata zona UMKM, e-parkir & satgas bersih pantai", desc: "Melibatkan Dispar, DLH, Dishub, dan pemuda desa.", days: 1, cost: 1.5, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 4, support: 8, sector: { pariwisata: 9, lingkungan: 6, ekonomi: 4 }, pad: 2.2 } },
        { label: "Kerahkan Satpol PP & DLH untuk penertiban cepat", desc: "Pantai langsung bersih, namun pedagang kecil sempat resah.", days: 1, cost: 0.6, eff: { kepuasan: 3, kepercayaan: 3, stres: 3, support: 2, sector: { ketertiban: 5, lingkungan: 4 } } },
        { label: "Kerja bakti masal bersama ASN & komunitas", desc: "Murah dan akrab, namun masalah parkir belum tuntas.", days: 1, cost: 0.2, eff: { kepuasan: 4, kepercayaan: 4, stres: 2, support: 5, sector: { lingkungan: 3, pariwisata: 2 } } },
        { label: "Biarkan dikelola karang taruna tanpa regulasi", desc: "Rawan pungli dan kebocoran retribusi daerah.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 1, support: -3, sector: { pariwisata: -4, ketertiban: -3 } } }
      ]
    },
    {
      id: "iss_kai_air",
      kecamatanId: "kaidipang",
      desa: "Inomunga",
      category: "layanan",
      title: "Pipa Distribusi Air Bersih Boroko Bocor",
      summary: "Gangguan tekanan air Perumda membuat ratusan rumah di Kaidipang hanya menerima air malam hari.",
      recommendedOpd: "perkim",
      legalRef: "Peraturan Pengelolaan Air Minum Daerah",
      mapOffset: { dx: 24, dy: 28 },
      inspectHint: "Penggantian pipa induk + tangki keliling gratis selama perbaikan menjaga simpati warga.",
      choices: [
        { label: "Ganti pipa induk & kirim mobil tangki gratis", desc: "Kerja sama Perumda, Perkim, dan BPBD 24 jam.", days: 1, cost: 2.1, best: true, eff: { kepuasan: 8, kepercayaan: 7, stres: 4, support: 8, sector: { infrastruktur: 6, kesehatan: 4 } } },
        { label: "Tambal titik bocor utama saja", desc: "Lebih murah, tapi berisiko pecah kembali bulan depan.", days: 1, cost: 0.7, eff: { kepuasan: 3, kepercayaan: 2, stres: 2, support: 3, sector: { infrastruktur: 2 } } },
        { label: "Jadwalkan gilir aliran & kirim edaran resmi", desc: "Mengurangi kaget warga tanpa perbaikan fisik segera.", days: 0, cost: 0.1, eff: { kepuasan: -2, kepercayaan: 1, stres: 1, support: -2, sector: { birokrasi: 1 } } },
        { label: "Arahkan warga memakai sumur bor masing-masing", desc: "Memicu kekecewaan besar terhadap kinerja Perumda.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -5, stres: 1, support: -7, sector: { kesehatan: -3 } } }
      ]
    },
    {
      id: "iss_kai_penerangan",
      kecamatanId: "kaidipang",
      desa: "Kuala",
      category: "sosial",
      title: "Lampu Jalan Utama Boroko–Kuala Padam",
      summary: "Sebanyak 18 titik PJU di ruas jalan Trans Sulawesi mati sehingga rawan kecelakaan malam hari.",
      recommendedOpd: "dishub",
      legalRef: "UU 22/2009 Lalu Lintas & Angkutan Jalan",
      mapOffset: { dx: -16, dy: 44 },
      inspectHint: "Konversi ke lampu LED tenaga surya menghemat tagihan listrik daerah sekaligus lebih awet.",
      choices: [
        { label: "Perbaiki jaringan & pasang LED tenaga surya", desc: "Terang sepanjang malam dan efisien jangka panjang.", days: 1, cost: 1.2, best: true, eff: { kepuasan: 7, kepercayaan: 5, stres: 3, support: 7, sector: { infrastruktur: 5, ketertiban: 6 } } },
        { label: "Ganti bohlam rusak dengan stok lama", desc: "Cepat nyala namun boros daya.", days: 1, cost: 0.4, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { ketertiban: 3 } } },
        { label: "Pasang rambu reflektor sementara", desc: "Tidak seterang PJU, hanya bantu visibilitas.", days: 0, cost: 0.2, eff: { kepuasan: 1, kepercayaan: 1, stres: 1, support: 1, sector: { ketertiban: 1 } } },
        { label: "Lempar tanggung jawab ke Balai Jalan Nasional", desc: "Warga melihat Bupati menghindar dari persoalan nyata.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 1, support: -4, sector: { birokrasi: -3 } } }
      ]
    },

    // --- BOLANGITANG BARAT ---
    {
      id: "iss_bb_pasar",
      kecamatanId: "bolangitang_barat",
      desa: "Bolangitang I",
      category: "ekonomi",
      title: "Drainase Pasar Tradisional Tersumbat",
      summary: "Setiap hujan deras, los sayur dan ikan tergenang sehingga omzet pedagang turun drastis.",
      recommendedOpd: "perindagkop",
      legalRef: "Perda Retribusi & Pengelolaan Pasar",
      mapOffset: { dx: 8, dy: -8 },
      inspectHint: "Normalisasi gorong-gorong plus retribusi transparan meningkatkan kenyamanan pembeli dan pedagang.",
      choices: [
        { label: "Normalisasi drainase & perbaiki lantai los pasar", desc: "Aksi gabungan PUPR, Perindagkop, dan paguyuban pedagang.", days: 1, cost: 1.7, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 4, support: 8, sector: { ekonomi: 7, infrastruktur: 5 }, pad: 1.5 } },
        { label: "Sedot genangan sementara dengan pompa BPBD", desc: "Mengatasi sesaat tapi tersumbat lagi saat hujan berikutnya.", days: 1, cost: 0.4, eff: { kepuasan: 3, kepercayaan: 2, stres: 2, support: 3, sector: { ekonomi: 2 } } },
        { label: "Ajak pedagang iuran pembersihan got", desc: "Menekan biaya, tetapi pedagang meminta timbal balik fasilitas.", days: 0, cost: 0.1, eff: { kepuasan: -1, kepercayaan: -1, stres: 2, support: -2, sector: { ekonomi: -1 } } },
        { label: "Tunda perbaikan sampai pasar direvitalisasi total", desc: "Kios makin sepi dan retribusi pasar menurun.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 1, support: -6, sector: { ekonomi: -4 } } }
      ]
    },
    {
      id: "iss_bb_buaya",
      kecamatanId: "bolangitang_barat",
      desa: "Tanjung Buaya",
      category: "ekonomi",
      title: "Akses Jalan Wisata Tanjung Buaya Berlubang",
      summary: "Pengunjung mengeluhkan jalan berbatu sepanjang 2 km menuju Pantai Tanjung Buaya yang indah.",
      recommendedOpd: "pupr",
      legalRef: "Perda Rencana Induk Pariwisata Daerah",
      mapOffset: { dx: 12, dy: -56 },
      inspectHint: "Lapen/paving rapi disertai papan petunjuk wisata dan promosi digital langsung menarik wisatawan Sulut–Gorontalo.",
      choices: [
        { label: "Perbaiki akses jalan & pasang penunjuk wisata", desc: "Duet PUPR & Dispar mengangkat destinasi unggulan.", days: 1, cost: 2.3, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 4, support: 8, sector: { pariwisata: 9, infrastruktur: 6 }, pad: 1.9 } },
        { label: "Ratakan tanah & timbun sirtu sementara", desc: "Cukup nyaman saat kemarau namun licin saat hujan.", days: 1, cost: 0.6, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { pariwisata: 3 } } },
        { label: "Tawarkan kerja sama CSR ke pengusaha lokal", desc: "Menghemat APBD tetapi proses negosiasi memakan waktu.", days: 1, cost: 0.2, eff: { kepuasan: 3, kepercayaan: 4, stres: 3, support: 3, sector: { birokrasi: 3 } } },
        { label: "Fokus promosi medsos tanpa perbaikan jalan", desc: "Wisatawan kecewa setelah tiba di lokasi.", days: 0, cost: 0.2, eff: { kepuasan: -3, kepercayaan: -4, stres: 1, support: -3, sector: { pariwisata: -3 } } }
      ]
    },
    {
      id: "iss_bb_banjir",
      kecamatanId: "bolangitang_barat",
      desa: "Ollot",
      category: "darurat",
      title: "Luapan Sungai Merendam Permukiman Ollot",
      summary: "Hujan lebat di hulu membuat puluhan rumah tergenang setinggi lutut dan memutus aktivitas pagi warga.",
      recommendedOpd: "bpbd",
      legalRef: "UU 24/2007 tentang Penanggulangan Bencana",
      mapOffset: { dx: -24, dy: 34 },
      inspectHint: "Buka dapur umum BPBD-Dinsos dan normalisasi sungai kecil di titik sumbatan kayu.",
      choices: [
        { label: "Buka dapur umum, evakuasi & bersihkan alur sungai", desc: "Respon cepat penuh dari BPBD, Dinsos, dan Satpol PP.", days: 1, cost: 2.0, best: true, eff: { kepuasan: 9, kepercayaan: 7, stres: 6, support: 9, sector: { lingkungan: 6, ketertiban: 4 } } },
        { label: "Kirim logistik sembako lewat kantor camat", desc: "Membantu warga terdampak, namun akar genangan tetap ada.", days: 1, cost: 0.9, eff: { kepuasan: 5, kepercayaan: 4, stres: 3, support: 5, sector: { lingkungan: 2 } } },
        { label: "Tetapkan siaga melalui grup komunikasi desa", desc: "Koordinasi baik tetapi warga butuh bantuan nyata.", days: 0, cost: 0.1, eff: { kepuasan: -1, kepercayaan: -1, stres: 2, support: -2, sector: { lingkungan: -1 } } },
        { label: "Tunggu air surut alami tanpa posko", desc: "Kritik tajam warganet langsung ramai.", days: 0, cost: 0, eff: { kepuasan: -7, kepercayaan: -6, stres: 2, support: -8, sector: { lingkungan: -5 } } }
      ]
    },
    {
      id: "iss_bb_sinyal",
      kecamatanId: "bolangitang_barat",
      desa: "Talaga",
      category: "layanan",
      title: "Blank Spot Internet di Sekolah & Kantor Desa",
      summary: "Guru dan perangkat desa kesulitan mengirim laporan daring serta mengakses materi belajar digital.",
      recommendedOpd: "diskominfo",
      legalRef: "Program Transformasi Digital Desa",
      mapOffset: { dx: 34, dy: 14 },
      inspectHint: "Pemasangan VSAT/WiFi publik di balai desa & sekolah menjadi solusi paling efektif.",
      choices: [
        { label: "Pasang WiFi desa & ajukan BTS prioritas", desc: "Diskominfo memfasilitasi akses internet bersama.", days: 1, cost: 1.4, best: true, eff: { kepuasan: 7, kepercayaan: 5, stres: 3, support: 7, sector: { pendidikan: 6, birokrasi: 5 } } },
        { label: "Berikan subsidi kuota guru & operator desa", desc: "Ringankan beban pribadi namun sinyal tetap lemah.", days: 1, cost: 0.5, eff: { kepuasan: 3, kepercayaan: 3, stres: 2, support: 3, sector: { pendidikan: 2 } } },
        { label: "Sentralisasi pengiriman laporan ke kantor camat", desc: "Menambah waktu tempuh perangkat desa.", days: 0, cost: 0.1, eff: { kepuasan: -1, kepercayaan: 0, stres: 1, support: -1, sector: { birokrasi: 1 } } },
        { label: "Abaikan karena dianggap urusan provider swasta", desc: "Meningkatkan ketimpangan layanan desa.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 0, support: -4, sector: { pendidikan: -3 } } }
      ]
    },

    // --- BOLANGITANG TIMUR ---
    {
      id: "iss_bt_kopra",
      kecamatanId: "bolangitang_timur",
      desa: "Bohabak II",
      category: "ekonomi",
      title: "Harga Kopra & Kelapa Anjlok",
      summary: "Petani kelapa di Bolangitang Timur resah karena harga jual kopra jatuh sementara biaya angkut tinggi.",
      recommendedOpd: "pertanian",
      legalRef: "UU 19/2013 Perlindungan & Pemberdayaan Petani",
      mapOffset: { dx: -14, dy: 18 },
      inspectHint: "Pelatihan minyak VCO & briket sabut lewat koperasi desa menaikkan pendapatan petani lebih dari 40%.",
      choices: [
        { label: "Dorong hilirisasi VCO & buka akses pembeli luar daerah", desc: "Distan dan Perindagkop memfasilitasi alat & promosi.", days: 1, cost: 2.1, best: true, eff: { kepuasan: 8, kepercayaan: 7, stres: 4, support: 9, sector: { pertanian: 8, ekonomi: 7 }, pad: 1.5 } },
        { label: "Fasilitasi gudang penyimpanan bersama sementara", desc: "Petani bisa menahan jual saat harga rendah.", days: 1, cost: 1.0, eff: { kepuasan: 5, kepercayaan: 4, stres: 3, support: 5, sector: { pertanian: 4 } } },
        { label: "Imbau tengkulak lokal membeli lebih adil", desc: "Niat baik namun kurang punya daya tekan.", days: 0, cost: 0.1, eff: { kepuasan: 0, kepercayaan: -1, stres: 2, support: 0, sector: { ekonomi: -1 } } },
        { label: "Biarkan mengikuti harga pasar nasional", desc: "Petani merasa pemerintah tidak hadir.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -5, stres: 1, support: -6, sector: { pertanian: -4 } } }
      ]
    },
    {
      id: "iss_bt_jalantani",
      kecamatanId: "bolangitang_timur",
      desa: "Biontong",
      category: "layanan",
      title: "Jalan Kantong Produksi Rusak Berat",
      summary: "Mobil pikap kesulitan mengangkut hasil kebun kelapa dan jagung setelah diguyur hujan sepekan.",
      recommendedOpd: "pupr",
      legalRef: "Program Infrastruktur Pertanian Daerah",
      mapOffset: { dx: 26, dy: 34 },
      inspectHint: "Perkerasan sirtu padat dan gorong-gorong sisi jalan paling cepat menuntaskan keluhan angkut panen.",
      choices: [
        { label: "Kerahkan alat berat & pengerasan sirtu jalan tani", desc: "Akses angkut panen lancar kembali sebelum puncak panen.", days: 1, cost: 1.9, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 4, support: 8, sector: { infrastruktur: 7, pertanian: 5 } } },
        { label: "Salurkan bantuan gerobak & biaya angkut sementara", desc: "Solusi kecil bagi petani terdekat.", days: 1, cost: 0.6, eff: { kepuasan: 3, kepercayaan: 3, stres: 2, support: 4, sector: { pertanian: 2 } } },
        { label: "Koordinasi perbaikan pakai padat karya Dana Desa", desc: "Menggerakkan tenaga kerja lokal walau pengerasan tipis.", days: 1, cost: 0.5, eff: { kepuasan: 4, kepercayaan: 3, stres: 3, support: 4, sector: { ekonomi: 2, infrastruktur: 2 } } },
        { label: "Tunda sampai tahun anggaran berikutnya", desc: "Ongkos distribusi makin mahal di mata warga.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 1, support: -5, sector: { infrastruktur: -3 } } }
      ]
    },
    {
      id: "iss_bt_tinangoha",
      kecamatanId: "bolangitang_timur",
      desa: "Binjeita",
      category: "sosial",
      title: "Minimnya Fasilitas Air Bersih & MCK Pantai Tinangoha",
      summary: "Kunjungan wisatawan lokal ke Pantai Tinangoha terkendala ketiadaan bilik bilas & tempat sampah terpilah.",
      recommendedOpd: "dispar",
      legalRef: "Perda Kepariwisataan Kabupaten Bolmut",
      mapOffset: { dx: 18, dy: -46 },
      inspectHint: "Bangun gazebo ramah lingkungan dan MCK komunal yang dikelola BumDes setempat.",
      choices: [
        { label: "Bangun MCK bersih, tempat bilas & kelola lewat BumDes", desc: "Menjaga alam sekaligus membuka pendapatan desa.", days: 1, cost: 1.3, best: true, eff: { kepuasan: 7, kepercayaan: 5, stres: 3, support: 7, sector: { pariwisata: 7, lingkungan: 4 }, pad: 1.1 } },
        { label: "Sediakan tangki air & tong sampah portabel", desc: "Praktis dan cepat menyambut akhir pekan.", days: 1, cost: 0.4, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { pariwisata: 3 } } },
        { label: "Ajak komunitas sadar wisata bersihkan lokasi", desc: "Bagus untuk partisipasi warga, tapi fasilitas belum ada.", days: 0, cost: 0.1, eff: { kepuasan: 2, kepercayaan: 2, stres: 1, support: 3, sector: { lingkungan: 2 } } },
        { label: "Tutup sementara kawasan wisata", desc: "Mengundang protes pelaku warung pantai.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 1, support: -6, sector: { pariwisata: -4 } } }
      ]
    },
    {
      id: "iss_bt_sampah",
      kecamatanId: "bolangitang_timur",
      desa: "Nagara",
      category: "sosial",
      title: "Tumpukan Sampah Liar di Tepi Jalan Desa",
      summary: "Warga mengeluhkan bau tidak sedap karena armada pengangkut sampah belum rutin menjangkau rute timur.",
      recommendedOpd: "dlh",
      legalRef: "UU 18/2008 Pengelolaan Sampah",
      mapOffset: { dx: -30, dy: -16 },
      inspectHint: "Jadwal angkut mingguan tetap plus bank sampah desa mengurangi volume sampah hingga setengahnya.",
      choices: [
        { label: "Tetapkan rute truk DLH & bentuk Bank Sampah Desa", desc: "Mengubah sampah bernilai ekonomi dan menjaga desa bersih.", days: 1, cost: 1.2, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 3, support: 7, sector: { lingkungan: 8, ekonomi: 2 } } },
        { label: "Angkut tumpukan sekaligus dengan truk sewaan", desc: "Bersih cepat, tapi perlu disiplin agar tak menumpuk lagi.", days: 1, cost: 0.5, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { lingkungan: 3 } } },
        { label: "Pasang papan larangan buang sampah & denda", desc: "Menegakkan aturan namun warga masih butuh tempat buang.", days: 0, cost: 0.1, eff: { kepuasan: 0, kepercayaan: 1, stres: 1, support: -1, sector: { ketertiban: 2 } } },
        { label: "Biarkan desa menangani pembakaran sampah sendiri", desc: "Asap mengganggu pernapasan & melanggar prinsip lingkungan.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 0, support: -4, sector: { lingkungan: -5 } } }
      ]
    },

    // --- BINTAUNA ---
    {
      id: "iss_bin_dermaga",
      kecamatanId: "bintauna",
      desa: "Bintauna Pantai",
      category: "ekonomi",
      title: "Sandaran Perahu & Dermaga Nelayan Lapuk",
      summary: "Tiang kayu tambatan perahu mulai keropos sehingga menyulitkan pendaratan hasil tangkapan saat ombak tinggi.",
      recommendedOpd: "perikanan",
      legalRef: "UU 7/2016 Perlindungan & Pemberdayaan Nelayan",
      mapOffset: { dx: -16, dy: -36 },
      inspectHint: "Rehab tambatan beton ringan + lampu suar kecil paling dibutuhkan nelayan Bintauna.",
      choices: [
        { label: "Rehabilitasi tambatan perahu & pasang lampu suar", desc: "Akses sandar aman dan bongkar muat ikan meningkat.", days: 1, cost: 2.3, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 4, support: 9, sector: { perikanan: 9, infrastruktur: 6 }, pad: 1.6 } },
        { label: "Ganti tiang kayu sementara yang paling rawan", desc: "Cepat selesai meski usia pakai terbatas.", days: 1, cost: 0.8, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { perikanan: 3 } } },
        { label: "Kirim proposal bantuan DAK Kelautan pusat", desc: "Tidak membebani APBD sekarang, tetapi kepastian menunggu.", days: 1, cost: 0.2, eff: { kepuasan: 1, kepercayaan: 2, stres: 2, support: 1, sector: { birokrasi: 2 } } },
        { label: "Minta nelayan mendaratkan perahu di desa sebelah", desc: "Menambah biaya BBM nelayan tiap hari.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -5, stres: 1, support: -7, sector: { perikanan: -4 } } }
      ]
    },
    {
      id: "iss_bin_sd",
      kecamatanId: "bintauna",
      desa: "Huntuk",
      category: "layanan",
      title: "Atap 2 Ruang Kelas SD Bocor Parah",
      summary: "Siswa di Desa Huntuk terpaksa belajar bergantian di ruang guru saat turun hujan deras.",
      recommendedOpd: "dikbud",
      legalRef: "Mandat Anggaran Pendidikan ≥ 20% APBD",
      mapOffset: { dx: 24, dy: 30 },
      inspectHint: "Rehabilitasi rangka baja ringan tahan rayap menjamin kegiatan belajar kembali normal.",
      choices: [
        { label: "Rehab atap baja ringan & pengadaan mebeler baru", desc: "Sekolah aman dan nyaman dalam waktu singkat.", days: 1, cost: 1.8, best: true, eff: { kepuasan: 8, kepercayaan: 7, stres: 3, support: 8, sector: { pendidikan: 9 } } },
        { label: "Tambal seng bocor sebagai langkah darurat", desc: "Menghentikan bocor sementara sambil tunggu renovasi penuh.", days: 1, cost: 0.5, eff: { kepuasan: 3, kepercayaan: 3, stres: 2, support: 3, sector: { pendidikan: 3 } } },
        { label: "Pinjam balai desa untuk kegiatan belajar", desc: "Siswa tetap aman dari hujan walau ruang kurang ideal.", days: 1, cost: 0.3, eff: { kepuasan: 3, kepercayaan: 2, stres: 2, support: 2, sector: { pendidikan: 2 } } },
        { label: "Liburkan sekolah tiap hujan deras", desc: "Kualitas belajar merosot dan memicu kemarahan orang tua.", days: 0, cost: 0, eff: { kepuasan: -7, kepercayaan: -6, stres: 1, support: -7, sector: { pendidikan: -6 } } }
      ]
    },
    {
      id: "iss_bin_minanga",
      kecamatanId: "bintauna",
      desa: "Kel. Bintauna",
      category: "sosial",
      title: "Penertiban Pedagang Malam & Lalu Lintas Kelurahan",
      summary: "Satu-satunya kelurahan di Bolmut makin ramai, namun lapak yang menjorok ke bahu jalan memicu kemacetan.",
      recommendedOpd: "satpolpp",
      legalRef: "Perda Ketertiban Umum & Ketenteraman Masyarakat",
      mapOffset: { dx: 0, dy: -4 },
      inspectHint: "Pendekatan humanis memindahkan lapak ke halaman pasar malam menjaga ekonomi sekaligus ketertiban.",
      choices: [
        { label: "Dialog humanis & relokasi ke zona kuliner malam", desc: "Jalan lancar, UMKM tetap laris dan rapi.", days: 1, cost: 0.9, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 4, support: 7, sector: { ketertiban: 7, ekonomi: 5 }, pad: 1.0 } },
        { label: "Sidak penertiban langsung tanpa ruang pengganti", desc: "Jalan cepat lengang tapi menuai protes pedagang.", days: 1, cost: 0.3, eff: { kepuasan: 1, kepercayaan: 1, stres: 4, support: -2, sector: { ketertiban: 5, ekonomi: -2 } } },
        { label: "Terapkan sistem buka-tutup arus saat jam sibuk", desc: "Kompromi ringan untuk akhir pekan.", days: 1, cost: 0.2, eff: { kepuasan: 3, kepercayaan: 2, stres: 2, support: 3, sector: { ketertiban: 2 } } },
        { label: "Biarkan semrawut agar pedagang tidak protes", desc: "Keluhan pengguna jalan Trans Sulawesi menumpuk.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 1, support: -4, sector: { ketertiban: -4 } } }
      ]
    },
    {
      id: "iss_bin_puskesmas",
      kecamatanId: "bintauna",
      desa: "Kopi",
      category: "layanan",
      title: "Ambulans Puskesmas Bintauna Mengalami Kerusakan",
      summary: "Rujukan pasien gawat darurat ke RSUD Boroko terhambat karena satu-satunya ambulans sedang mogok.",
      recommendedOpd: "dinkes",
      legalRef: "Standar Pelayanan Minimal (SPM) Kesehatan",
      mapOffset: { dx: -24, dy: 28 },
      inspectHint: "Perbaikan mesin segera + siaga mobil operasional camat menjamin keselamatan warga.",
      choices: [
        { label: "Servis total & tugaskan ambulans cadangan dari Dinkes", desc: "Rujukan pasien tetap berjalan lancar 24 jam.", days: 1, cost: 1.4, best: true, eff: { kepuasan: 8, kepercayaan: 7, stres: 4, support: 8, sector: { kesehatan: 8 } } },
        { label: "Sewa kendaraan rujukan darurat di Bintauna", desc: "Cepat membantu warga, biaya operasional lumayan.", days: 1, cost: 0.8, eff: { kepuasan: 5, kepercayaan: 4, stres: 2, support: 5, sector: { kesehatan: 4 } } },
        { label: "Gunakan mobil dinas camat sementara", desc: "Solidaritas baik namun fasilitas medis kurang lengkap.", days: 0, cost: 0.1, eff: { kepuasan: 2, kepercayaan: 2, stres: 2, support: 2, sector: { kesehatan: 1 } } },
        { label: "Minta keluarga pasien cari kendaraan sendiri", desc: "Sangat berisiko bagi nyawa dan citra kepala daerah.", days: 0, cost: 0, eff: { kepuasan: -8, kepercayaan: -8, stres: 2, support: -8, sector: { kesehatan: -6 } } }
      ]
    },

    // --- SANGKUB ---
    {
      id: "iss_sgk_irigasi",
      kecamatanId: "sangkub",
      desa: "Sangkub I",
      category: "ekonomi",
      title: "Saluran Irigasi Lumbung Padi Dangkal & Bocor",
      summary: "Ratusan hektare sawah di Sangkub terancam gagal tanam karena debit air irigasi turun tajam.",
      recommendedOpd: "pertanian",
      legalRef: "Program Swasembada Pangan Daerah",
      mapOffset: { dx: -8, dy: 16 },
      inspectHint: "Normalisasi sedimen 3 km dan perbaikan pintu air bersama Perkumpulan Petani Pemakai Air (P3A).",
      choices: [
        { label: "Normalisasi irigasi & rehabilitasi pintu air", desc: "Mengamankan musim tanam raya lumbung pangan Bolmut.", days: 1, cost: 2.5, best: true, eff: { kepuasan: 9, kepercayaan: 7, stres: 4, support: 10, sector: { pertanian: 10, infrastruktur: 6 }, pad: 1.8 } },
        { label: "Bantuan pompa air portabel bagi kelompok tani", desc: "Membantu sawah terdekat sambil irigasi diperbaiki.", days: 1, cost: 1.1, eff: { kepuasan: 5, kepercayaan: 4, stres: 3, support: 5, sector: { pertanian: 5 } } },
        { label: "Gerakan padat karya bersih saluran bersama TNI-Polri", desc: "Hemat anggaran dan kompak, meski perbaikan beton tertunda.", days: 1, cost: 0.4, eff: { kepuasan: 5, kepercayaan: 4, stres: 2, support: 6, sector: { pertanian: 3, ketertiban: 2 } } },
        { label: "Imbau petani beralih sementara ke palawija", desc: "Menurunkan produksi beras kebanggaan Sangkub.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 1, support: -5, sector: { pertanian: -5 } } }
      ]
    },
    {
      id: "iss_sgk_pupuk",
      kecamatanId: "sangkub",
      desa: "Sidodadi",
      category: "layanan",
      title: "Antrean & Kelangkaan Pupuk Bersubsidi",
      summary: "Kelompok tani menduga distribusi pupuk tidak tepat sasaran menjelang masa pemupukan pertama.",
      recommendedOpd: "ketapang",
      legalRef: "Peraturan Distribusi Pupuk Bersubsidi",
      mapOffset: { dx: 24, dy: -20 },
      inspectHint: "Audit e-RDKK bersama Inspektorat & Satpol PP mengungkap stok menumpuk di dua kios nakal.",
      choices: [
        { label: "Audit distributor, buka data stok & sidak kios", desc: "Menegakkan keadilan dan menjaga ketahanan pangan.", days: 1, cost: 0.9, best: true, eff: { kepuasan: 8, kepercayaan: 8, stres: 5, support: 8, sector: { pertanian: 7, birokrasi: 6 } } },
        { label: "Subsidi pupuk organik lokal untuk penyeimbang", desc: "Meringankan petani sambil tunggu kuota pusat.", days: 1, cost: 1.2, eff: { kepuasan: 5, kepercayaan: 4, stres: 3, support: 6, sector: { pertanian: 5, lingkungan: 2 } } },
        { label: "Kirim surat permohonan tambahan kuota ke Kementan", desc: "Langkah formal baik, tapi dampak tidak instan.", days: 1, cost: 0.1, eff: { kepuasan: 1, kepercayaan: 2, stres: 2, support: 1, sector: { birokrasi: 2 } } },
        { label: "Minta petani beli pupuk non-subsidi sementara", desc: "Beban biaya tanam melonjak tinggi.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -6, stres: 1, support: -7, sector: { pertanian: -4 } } }
      ]
    },
    {
      id: "iss_sgk_trans",
      kecamatanId: "sangkub",
      desa: "Busisingo",
      category: "darurat",
      title: "Longsor Kecil Menutup Separuh Jalur Trans Sulawesi",
      summary: "Tebing tanah di perbatasan timur longsor akibat hujan malam sehingga truk logistik mengantre panjang.",
      recommendedOpd: "bpbd",
      legalRef: "UU 24/2007 Tanggap Darurat Bencana",
      mapOffset: { dx: 36, dy: 8 },
      inspectHint: "Ekskavator BPBD/PUPR membuka jalur dua arah dalam beberapa jam disertai sistem buka-tutup aman.",
      choices: [
        { label: "Kerahkan ekskavator BPBD & tim buka-tutup Dishub", desc: "Jalur ekonomi Manado–Boroko–Gorontalo segera pulih.", days: 1, cost: 1.6, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 5, support: 8, sector: { infrastruktur: 6, ketertiban: 5 } } },
        { label: "Pasang garis pengaman & alihkan kendaraan ringan", desc: "Mencegah kecelakaan namun truk besar tetap tertahan.", days: 1, cost: 0.4, eff: { kepuasan: 3, kepercayaan: 2, stres: 3, support: 2, sector: { ketertiban: 3 } } },
        { label: "Tunggu alat berat Balai Jalan Nasional tiba", desc: "Hemat kas tapi antrean logistik berlarut.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 2, support: -5, sector: { infrastruktur: -3 } } },
        { label: "Paksa warga membersihkan tanah secara manual", desc: "Berisiko longsor susulan.", days: 0, cost: 0.1, eff: { kepuasan: -5, kepercayaan: -5, stres: 2, support: -5, sector: { lingkungan: -3 } } }
      ]
    },
    {
      id: "iss_sgk_umkm",
      kecamatanId: "sangkub",
      desa: "Sangtombolang",
      category: "ekonomi",
      title: "Kemas & Pemasaran Beras Lokal Sangkub",
      summary: "Beras Sangkub berkualitas tinggi tetapi masih banyak dijual curah tanpa merek daerah.",
      recommendedOpd: "perindagkop",
      legalRef: "Program Bangga Buatan Indonesia / UMKM Daerah",
      mapOffset: { dx: -26, dy: -28 },
      inspectHint: "Kemasan resmi 'Beras Sangkub Bolmut' dan serapan ASN meningkatkan harga jual petani.",
      choices: [
        { label: "Luncurkan merek 'Beras Sangkub' & serap untuk ASN", desc: "Meningkatkan kebanggaan daerah dan ekonomi desa.", days: 1, cost: 1.3, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 3, support: 9, sector: { ekonomi: 8, pertanian: 6 }, pad: 1.3 } },
        { label: "Adakan pameran pangan di Taman Keydupa Boroko", desc: "Promosi meriah namun jangkauan masih lokal.", days: 1, cost: 0.7, eff: { kepuasan: 4, kepercayaan: 4, stres: 2, support: 5, sector: { ekonomi: 4, pariwisata: 2 } } },
        { label: "Pelatihan pembukuan digital untuk kelompok tani", desc: "Bagus untuk jangka panjang walau efek belum terasa.", days: 1, cost: 0.4, eff: { kepuasan: 3, kepercayaan: 3, stres: 2, support: 3, sector: { ekonomi: 3 } } },
        { label: "Tunda dukungan hingga ada investor luar", desc: "Potensi unggulan daerah tetap belum tergarap.", days: 0, cost: 0, eff: { kepuasan: -2, kepercayaan: -2, stres: 0, support: -3, sector: { ekonomi: -2 } } }
      ]
    },

    // --- 6 NEW ISSUES BASED ON REAL BOLMUT POLICY CHALLENGES ---
    {
      id: "iss_kai_rsud_air",
      kecamatanId: "kaidipang",
      desa: "Boroko",
      category: "darurat",
      title: "Air Keruh di Instalasi Pipa RSUD Bolmut",
      summary: "Pasien dan keluarga mengeluhkan aliran air sempat keruh akibat endapan perbaikan jaringan pipa di ruang pelayanan RSUD.",
      recommendedOpd: "dinkes",
      legalRef: "Standar Mutu Pelayanan Rumah Sakit",
      mapOffset: { dx: 48, dy: 52 },
      inspectHint: "Pengurasan (flushing) menyeluruh + pasokan tangki bersih darurat & keterbukaan informasi paling efektif meredam keresahan pasien.",
      choices: [
        { label: "Flushing pipa total, tangki cadangan & konferensi pers", desc: "Jamin air jernih dan sampaikan progres jujur ke keluarga pasien.", days: 1, cost: 1.4, best: true, eff: { kepuasan: 6, kepercayaan: 8, stres: 5, support: 7, sector: { kesehatan: 8, birokrasi: 4 } } },
        { label: "Pasok galon & tangki darurat selama perbaikan", desc: "Membantu kebutuhan dasar pasien, tapi pipa tetap butuh pengurasan.", days: 1, cost: 0.7, eff: { kepuasan: 3, kepercayaan: 3, stres: 3, support: 3, sector: { kesehatan: 3 } } },
        { label: "Tugaskan klarifikasi tertulis dari humas RSUD", desc: "Kurang menenangkan bila pasien belum melihat perbaikan nyata.", days: 0, cost: 0.1, eff: { kepuasan: -2, kepercayaan: -1, stres: 2, support: -2, sector: { kesehatan: -1 } } },
        { label: "Abaikan karena dianggap keluhan teknis biasa", desc: "Keluhan cepat viral dan memukul kepercayaan layanan kesehatan.", days: 0, cost: 0, eff: { kepuasan: -7, kepercayaan: -8, stres: 2, support: -7, sector: { kesehatan: -5 } } }
      ]
    },
    {
      id: "iss_bt_kakao",
      kecamatanId: "bolangitang_timur",
      desa: "Saleo",
      category: "ekonomi",
      title: "Harga Kakao & Cengkih Mentah Anjlok",
      summary: "Banyak petani masih menjual hasil perkebunan mentah tanpa pengolahan sehingga rentan fluktuasi harga dan rantai pasok panjang.",
      recommendedOpd: "pertanian",
      legalRef: "Strategi Hilirisasi Komoditas Perkebunan",
      mapOffset: { dx: 46, dy: 58 },
      inspectHint: "Fermentasi kakao standar ekspor & koperasi pengolah bersama menaikkan nilai jual dibanding subsidi sesaat.",
      choices: [
        { label: "Dukung rumah fermentasi kakao & koperasi pemasaran", desc: "Naikkan nilai tambah produk petani ke pembeli regional.", days: 1, cost: 2.1, best: true, eff: { kepuasan: 6, kepercayaan: 6, stres: 4, support: 8, sector: { pertanian: 8, ekonomi: 7 }, pad: 1.4 } },
        { label: "Subsidi biaya angkut hasil panen ke pelabuhan", desc: "Meringankan biaya petani musim ini, tapi tidak permanen.", days: 1, cost: 1.2, eff: { kepuasan: 4, kepercayaan: 2, stres: 3, support: 5, sector: { pertanian: 3 } } },
        { label: "Gelar sosialisasi harga wajar bersama tengkulak", desc: "Komunikasi baik namun tidak banyak mengubah margin petani.", days: 0, cost: 0.2, eff: { kepuasan: 0, kepercayaan: 1, stres: 2, support: 0, sector: { ekonomi: 1 } } },
        { label: "Biarkan petani menghadapi harga pasar sendiri", desc: "Pendapatan rumah tangga kebun merosot.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -5, stres: 1, support: -6, sector: { pertanian: -4 } } }
      ]
    },
    {
      id: "iss_pino_listrik",
      kecamatanId: "pinogaluman",
      desa: "Kayuogu",
      category: "layanan",
      title: "Elektrifikasi Dusun Pelosok Belum Merata",
      summary: "Sejumlah rumah di dusun pegunungan dan perbatasan masih mengalami keterbatasan akses listrik stabil pada malam hari.",
      recommendedOpd: "perkim",
      legalRef: "Program Pemerataan Listrik Perdesaan",
      mapOffset: { dx: -44, dy: 56 },
      inspectHint: "Kombinasi usulan perluasan tiang PLN dan PLTS komunal cepat menerangi rumah warga di titik terjauh.",
      choices: [
        { label: "Pasang PLTS komunal & dorong perluasan jaringan PLN", desc: "Solusi nyata bagi dusun terpencil sambil menunggu jaringan utama.", days: 1, cost: 2.2, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 4, support: 9, sector: { infrastruktur: 7, pendidikan: 4 } } },
        { label: "Bantuan lampu tenaga surya rumah tangga sementara", desc: "Meringankan aktivitas belajar malam dengan biaya sedang.", days: 1, cost: 0.9, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 5, sector: { infrastruktur: 3 } } },
        { label: "Kirim surat permohonan percepatan ke PLN Sulut", desc: "Langkah formal penting namun warga tetap menunggu lama.", days: 1, cost: 0.1, eff: { kepuasan: 1, kepercayaan: 2, stres: 2, support: 1, sector: { birokrasi: 2 } } },
        { label: "Tunda sampai anggaran infrastruktur lebih besar", desc: "Ketimpangan desa pelosok makin terasa.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 0, support: -6, sector: { infrastruktur: -3 } } }
      ]
    },
    {
      id: "iss_bb_kemiskinan",
      kecamatanId: "bolangitang_barat",
      desa: "Sonuo",
      category: "sosial",
      title: "Terbatasnya Lapangan Kerja Formal & Kemiskinan",
      summary: "Pemuda desa mengeluhkan minimnya peluang kerja selain bertani/melaut tradisional, menekan laju penurunan kemiskinan.",
      recommendedOpd: "dinsos",
      legalRef: "Program Percepatan Pengentasan Kemiskinan",
      mapOffset: { dx: -46, dy: 60 },
      inspectHint: "Padat karya perbaikan jalan & pelatihan usaha kreatif memberi penghasilan berkelanjutan dibanding bansos tunai sekali habis.",
      choices: [
        { label: "Buka padat karya infrastruktur & pelatihan UMKM", desc: "Serap tenaga kerja lokal sekaligus benahi fasilitas desa.", days: 1, cost: 2.0, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 4, support: 8, sector: { ekonomi: 8, infrastruktur: 4 }, pad: 1.0 } },
        { label: "Salurkan bantuan sosial pangan langsung", desc: "Cepat meringankan keluarga rentan, tapi bukan solusi jangka panjang.", days: 1, cost: 1.1, eff: { kepuasan: 5, kepercayaan: 2, stres: 2, support: 5, sector: { ekonomi: 1 } } },
        { label: "Fasilitasi info lowongan kerja luar daerah", desc: "Membuka opsi migrasi kerja meski talenta muda keluar Bolmut.", days: 0, cost: 0.2, eff: { kepuasan: 0, kepercayaan: 1, stres: 1, support: -1, sector: { birokrasi: 1 } } },
        { label: "Tidak ada intervensi khusus pekan ini", desc: "Angka keluhan kesejahteraan masyarakat meningkat.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -5, stres: 0, support: -6, sector: { ekonomi: -4 } } }
      ]
    },
    {
      id: "iss_kai_pasar_boroko",
      kecamatanId: "kaidipang",
      desa: "Boroko Timur",
      category: "ekonomi",
      title: "Penataan Pasar Boroko & Pasar Temporer",
      summary: "Dilema nyata: aktivitas pasar temporer menghidupkan pedagang kecil, tetapi memicu kemacetan & kebocoran retribusi daerah.",
      recommendedOpd: "perindagkop",
      legalRef: "Perda Ketertiban Umum & Retribusi Pasar",
      mapOffset: { dx: 48, dy: 58 },
      inspectHint: "Penertiban tegas menaikkan ketertiban & PAD, walau akan ada gesekan sesaat dengan sebagian pedagang.",
      choices: [
        { label: "Tata ketat, wajib retribusi QRIS & geser ke zona resmi", desc: "Tertib & naikkan PAD, namun sebagian pedagang sempat protes.", days: 1, cost: 1.3, best: true, eff: { kepuasan: 2, kepercayaan: 6, stres: 5, support: 3, sector: { ketertiban: 8, ekonomi: 5 }, pad: 2.0 } },
        { label: "Sediakan fasilitas bertahap tanpa penertiban ketat", desc: "Pedagang senang, tetapi kemacetan & kebocoran kas masih terjadi.", days: 1, cost: 0.8, eff: { kepuasan: 4, kepercayaan: -1, stres: 3, support: 4, sector: { ketertiban: -2 } } },
        { label: "Tugaskan Satpol PP menertibkan langsung pagi ini", desc: "Jalan cepat bersih, tapi memicu ketidakpuasan besar pedagang.", days: 1, cost: 0.3, eff: { kepuasan: -4, kepercayaan: 2, stres: 5, support: -5, sector: { ketertiban: 6, ekonomi: -3 } } },
        { label: "Biarkan berjalan apa adanya", desc: "Warga pengguna jalan & pembayar pajak resmi merasa dirugikan.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -5, stres: 1, support: -4, sector: { ketertiban: -4 } } }
      ]
    },
    {
      id: "iss_bin_breakwater",
      kecamatanId: "bintauna",
      desa: "Voa'a",
      category: "darurat",
      title: "Kebutuhan Breakwater Pengaman Pantai Bertahap",
      summary: "Abrasi konstan di pesisir Voa'a mengancam lahan warga. Biaya breakwater permanen sangat besar bagi kapasitas APBD Bolmut.",
      recommendedOpd: "pupr",
      legalRef: "Program Pengamanan Pesisir Laut Sulawesi",
      mapOffset: { dx: 44, dy: -46 },
      inspectHint: "Penanganan bertahap di titik paling kritis sambil mengajukan dana DAK Pusat menjaga keseimbangan kas daerah.",
      choices: [
        { label: "Bangun segmen kritis & lobi DAK Pengaman Pantai", desc: "Realistis untuk fiskal Bolmut sekaligus melindungi rumah warga.", days: 1, cost: 2.6, best: true, eff: { kepuasan: 6, kepercayaan: 7, stres: 5, support: 8, sector: { lingkungan: 8, infrastruktur: 5 } } },
        { label: "Pasang tanggul batu darurat skala kecil", desc: "Lebih ringan di kas, tetapi butuh perawatan tiap musim barat.", days: 1, cost: 1.0, eff: { kepuasan: 3, kepercayaan: 3, stres: 3, support: 4, sector: { lingkungan: 3 } } },
        { label: "Ajukan proposal penuh ke kementerian tanpa aksi fisik", desc: "Hemat kas saat ini, tetapi warga pesisir cemas menunggu.", days: 1, cost: 0.2, eff: { kepuasan: -1, kepercayaan: 1, stres: 2, support: -2, sector: { birokrasi: 2 } } },
        { label: "Tunda sampai fiskal daerah pulih penuh", desc: "Erosi pantai makin mendekati pemukiman.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -5, stres: 1, support: -7, sector: { lingkungan: -5 } } }
      ]
    }
  ];

  /* 12 Approval Documents (Menunggu Persetujuan Bupati) */
  const APPROVALS = [
    {
      id: "app_beasiswa",
      title: "SK Beasiswa Mahasiswa Berprestasi Bolmut",
      sender: "Dinas Pendidikan & Kebudayaan",
      summary: "Penyaluran beasiswa bagi 120 mahasiswa asal 6 kecamatan yang kuliah di dalam maupun luar Sulawesi Utara.",
      risk: "aman",
      advice: "Sesuai mandat pendidikan & transparan.",
      effects: {
        setujui: { kepuasan: 5, kepercayaan: 5, integritas: 2, kas: -1.4, msg: "Beasiswa disahkan! Keluarga mahasiswa di 6 kecamatan bersyukur." },
        catatan: { kepuasan: 4, kepercayaan: 6, integritas: 4, kas: -1.2, msg: "Disahkan dengan catatan verifikasi ulang data ekonomi penerima." },
        kembalikan: { kepuasan: -4, kepercayaan: -3, integritas: 0, kas: 0, msg: "Berkas dikembalikan; pencairan beasiswa tertunda." }
      }
    },
    {
      id: "app_markup_mobdin",
      title: "Usulan Pengadaan 3 Mobil Dinas Mewah Baru",
      sender: "Bagian Umum Setda",
      summary: "Proposal pembelian kendaraan dinas harga tinggi di atas standar satuan harga dengan alasan protokoler.",
      risk: "rawan",
      advice: "Peringatan: melampaui prinsip efisiensi belanja daerah.",
      effects: {
        setujui: { kepuasan: -8, kepercayaan: -10, integritas: -12, kas: -2.8, msg: "Warganet geram! Belanja mobil mewah di tengah jalan rusak disorot." },
        catatan: { kepuasan: -2, kepercayaan: -1, integritas: -2, kas: -1.1, msg: "Disetujui hanya 1 unit kendaraan operasional standar." },
        kembalikan: { kepuasan: 5, kepercayaan: 8, integritas: 8, kas: 0, msg: "Keputusan tegas! Publik memuji penghematan anggaran daerah." }
      }
    },
    {
      id: "app_poskesdes",
      title: "Revitalisasi 4 Poskesdes Desa Terpencil",
      sender: "Dinas Kesehatan",
      summary: "Perbaikan ruang bersalin dan pengadaan alat tensi/timbang bayi di desa terpencil Pinogaluman & Sangkub.",
      risk: "aman",
      advice: "Prioritas layanan dasar warga desa.",
      effects: {
        setujui: { kepuasan: 5, kepercayaan: 4, integritas: 2, kas: -1.2, msg: "Renovasi Poskesdes berjalan; layanan ibu & anak makin dekat." },
        catatan: { kepuasan: 5, kepercayaan: 6, integritas: 3, kas: -1.2, msg: "Disahkan dengan instruksi pengawasan kualitas material oleh Inspektorat." },
        kembalikan: { kepuasan: -4, kepercayaan: -4, integritas: -1, kas: 0, msg: "Warga desa kecewa fasilitas kesehatan tertunda." }
      }
    },
    {
      id: "app_tambang_liar",
      title: "Rekomendasi Izin Galian C Tanpa Kajian Lingkungan",
      sender: "DPMPTSP (Usulan Pihak Ketiga)",
      summary: "Permohonan percepatan izin tambang pasir/batu dekat aliran sungai tanpa dokumen AMDAL lengkap.",
      risk: "rawan",
      advice: "Peringatan keras: berpotensi memicu banjir & melanggar aturan lingkungan.",
      effects: {
        setujui: { kepuasan: -7, kepercayaan: -11, integritas: -14, kas: 1.5, msg: "Risiko bencana & skandal lingkungan! Kepercayaan merosot tajam." },
        catatan: { kepuasan: 1, kepercayaan: 2, integritas: 2, kas: 0, msg: "Izin ditangguhkan sampai kajian DLH & AMDAL tuntas." },
        kembalikan: { kepuasan: 6, kepercayaan: 8, integritas: 9, kas: 0, msg: "Berkas ditolak tegas demi keselamatan sungai & warga Bolmut!" }
      }
    },
    {
      id: "app_digital_surat",
      title: "Penerapan Tanda Tangan Elektronik & e-Office OPD",
      sender: "Dinas Kominfo & BKPSDM",
      summary: "Modernisasi persuratan antar-OPD untuk memangkas kertas dan mempercepat disposisi.",
      risk: "aman",
      advice: "Mendorong efisiensi dan transparansi birokrasi.",
      effects: {
        setujui: { kepuasan: 3, kepercayaan: 5, integritas: 4, kas: -0.7, msg: "e-Office diluncurkan; surat dinas kini jauh lebih cepat." },
        catatan: { kepuasan: 4, kepercayaan: 6, integritas: 5, kas: -0.7, msg: "Disetujui dengan target pelatihan seluruh admin OPD bulan ini." },
        kembalikan: { kepuasan: -2, kepercayaan: -2, integritas: 0, kas: 0, msg: "Digitalisasi tertunda; tumpukan map kertas tetap tinggi." }
      }
    },
    {
      id: "app_hibah_fiksi",
      title: "Bantuan Hibah Ormas Tanpa Verifikasi Alamat",
      sender: "Proposal Eksternal",
      summary: "Permohonan hibah sosial Rp400 juta dari lembaga yang baru berdiri 2 pekan dan belum punya laporan kegiatan.",
      risk: "rawan",
      advice: "Peringatan: rawan temuan BPK jika dicairkan tanpa verifikasi faktual.",
      effects: {
        setujui: { kepuasan: -4, kepercayaan: -9, integritas: -12, kas: -0.8, msg: "Rawan temuan audit! Lembaga tersebut tidak memiliki rekam jejak jelas." },
        catatan: { kepuasan: 2, kepercayaan: 5, integritas: 5, kas: 0, msg: "Dicatat untuk diverifikasi faktual Inspektorat & Kesbangpol terlebih dahulu." },
        kembalikan: { kepuasan: 4, kepercayaan: 7, integritas: 7, kas: 0, msg: "Tepat sekali! Kas daerah aman dari potensi penyimpangan." }
      }
    },
    {
      id: "app_retribusi_qris",
      title: "Pembayaran Retribusi Pasar & Wisata via QRIS",
      sender: "Bapenda & Bank Mitra",
      summary: "Mengurangi kebocoran kas retribusi harian di pasar dan loket wisata Batu Pinagut.",
      risk: "aman",
      advice: "Menjamin transparansi & potensi kenaikan PAD.",
      effects: {
        setujui: { kepuasan: 4, kepercayaan: 6, integritas: 5, kas: -0.5, pad: 2.4, msg: "Retribusi QRIS aktif! Penerimaan daerah mulai naik bersih." },
        catatan: { kepuasan: 5, kepercayaan: 7, integritas: 6, kas: -0.5, pad: 2.8, msg: "Disetujui dengan sosialisasi ramah bagi pedagang lanjut usia." },
        kembalikan: { kepuasan: -2, kepercayaan: -3, integritas: -1, kas: 0, msg: "Potensi kebocoran retribusi tunai belum teratasi." }
      }
    },
    {
      id: "app_benih_padi",
      title: "Pengadaan Benih Padi Unggul untuk Petani Sangkub",
      sender: "Dinas Pertanian",
      summary: "Bantuan benih bersertifikat untuk mendukung panen raya 2027 di 16 desa Kecamatan Sangkub.",
      risk: "aman",
      advice: "Mendukung langsung ketahanan pangan Bolmut.",
      effects: {
        setujui: { kepuasan: 6, kepercayaan: 5, integritas: 2, kas: -1.1, msg: "Benih unggul disalurkan tepat sebelum musim tanam." },
        catatan: { kepuasan: 6, kepercayaan: 6, integritas: 4, kas: -1.0, msg: "Disahkan dengan kewajiban uji daya tumbuh benih di lapangan." },
        kembalikan: { kepuasan: -4, kepercayaan: -3, integritas: 0, kas: 0, msg: "Kelompok tani Sangkub mengeluhkan keterlambatan benih." }
      }
    },
    {
      id: "app_perahu_bantuan",
      title: "Bantuan Mesin Tempel & Rompi Keselamatan Nelayan",
      sender: "Dinas Perikanan",
      summary: "Penyerahan paket keselamatan melaut bagi 45 nelayan kecil di Bintauna & Pinogaluman.",
      risk: "aman",
      advice: "Berdampak nyata bagi keselamatan & pendapatan nelayan.",
      effects: {
        setujui: { kepuasan: 6, kepercayaan: 5, integritas: 2, kas: -1.3, msg: "Nelayan Bintauna & Pinogaluman menyambut gembira bantuan ini." },
        catatan: { kepuasan: 6, kepercayaan: 6, integritas: 3, kas: -1.2, msg: "Disetujui dengan pengundian terbuka & kartu nelayan aktif." },
        kembalikan: { kepuasan: -4, kepercayaan: -4, integritas: 0, kas: 0, msg: "Program keselamatan melaut tertunda." }
      }
    },
    {
      id: "app_honorer_siluman",
      title: "Pengangkatan Staf Khusus Titipan di Luar Kuota",
      sender: "Usulan Tim Eksternal",
      summary: "Permintaan menambah 10 tenaga kontrak non-ASN tanpa analisis beban kerja dan anggaran khusus.",
      risk: "rawan",
      advice: "Melanggar disiplin belanja pegawai & aturan ASN.",
      effects: {
        setujui: { kepuasan: -5, kepercayaan: -8, integritas: -10, kas: -1.0, msg: "Publik menilai terjadi nepotisme di lingkungan birokrasi." },
        catatan: { kepuasan: 1, kepercayaan: 3, integritas: 3, kas: 0, msg: "Dialihkan ke mekanisme seleksi transparan BKPSDM." },
        kembalikan: { kepuasan: 4, kepercayaan: 7, integritas: 7, kas: 0, msg: "Prinsip meritokrasi terjaga! Belanja pegawai tetap terkendali." }
      }
    },
    {
      id: "app_fest_pinagut",
      title: "Proposal Festival Pesona Batu Pinagut 2027",
      sender: "Dinas Pariwisata & UMKM",
      summary: "Agenda tahunan menampilkan budaya Bolmut, lomba perahu hias, dan bazar binarundak serta kacang goyang.",
      risk: "aman",
      advice: "Menggerakkan UMKM lokal & menarik wisatawan.",
      effects: {
        setujui: { kepuasan: 6, kepercayaan: 4, integritas: 1, kas: -0.9, pad: 1.8, msg: "Festival disahkan! Pelaku UMKM Boroko mulai menyiapkan lapak." },
        catatan: { kepuasan: 7, kepercayaan: 6, integritas: 3, kas: -0.8, pad: 2.0, msg: "Disetujui dengan syarat 100% melibatkan UMKM lokal & bebas sampah plastik." },
        kembalikan: { kepuasan: -3, kepercayaan: -2, integritas: 0, kas: 0, msg: "Event promosi wisata andalan tahun ini tertunda." }
      }
    },
    {
      id: "app_sanksi_disiplin",
      title: "Rekomendasi Pembinaan ASN Sering Bolos",
      sender: "BKPSDM & Inspektorat",
      summary: "Hasil pemeriksaan kehadiran menemukan 3 pegawai yang absen tanpa keterangan lebih dari 10 hari kerja.",
      risk: "aman",
      advice: "Penegakan PP 94/2021 tentang Disiplin PNS.",
      effects: {
        setujui: { kepuasan: 4, kepercayaan: 7, integritas: 6, kas: 0, msg: "Disiplin ASN ditegakkan secara adil sesuai aturan." },
        catatan: { kepuasan: 4, kepercayaan: 7, integritas: 6, kas: 0, msg: "Dijatuhi pembinaan tegas plus pemantauan kehadiran 3 bulan." },
        kembalikan: { kepuasan: -3, kepercayaan: -5, integritas: -4, kas: 0, msg: "ASN berprestasi merasa tidak adil jika pelanggaran dibiarkan." }
      }
    }
  ];

  /* 10 Invitations / Agenda */
  const INVITATIONS = [
    { id: "inv_musrenbang", title: "Musrenbang Kecamatan Bolangitang Timur", loc: "Bohabak I", urgency: "Tinggi", hadir: { kepuasan: 5, kepercayaan: 5, stres: 6, supportKec: { id: "bolangitang_timur", val: 7 } }, wakil: { kepuasan: 2, kepercayaan: 2, cohesion: 5, supportKec: { id: "bolangitang_timur", val: 3 } } },
    { id: "inv_panen", title: "Panen Raya Lumbung Padi Sangkub", loc: "Sangkub I", urgency: "Tinggi", hadir: { kepuasan: 6, kepercayaan: 5, stres: 5, supportKec: { id: "sangkub", val: 8 }, pad: 0.8 }, wakil: { kepuasan: 3, kepercayaan: 2, cohesion: 4, supportKec: { id: "sangkub", val: 4 } } },
    { id: "inv_adat", title: "Silaturahmi Tokoh Adat Bolaang Mongondow Utara", loc: "Boroko", urgency: "Sedang", hadir: { kepuasan: 5, kepercayaan: 6, stres: 4, supportKec: { id: "kaidipang", val: 6 } }, wakil: { kepuasan: 1, kepercayaan: 1, cohesion: 3, supportKec: { id: "kaidipang", val: 2 } } },
    { id: "inv_gubernur", title: "Rakor Kepala Daerah se-Sulawesi Utara", loc: "Manado", urgency: "Tinggi", hadir: { kepuasan: 3, kepercayaan: 6, stres: 8, pad: 1.4 }, wakil: { kepuasan: 1, kepercayaan: 2, cohesion: 6 } },
    { id: "inv_bintauna", title: "Pelepasan Kapal Nelayan & Doa Bersama", loc: "Minanga, Bintauna", urgency: "Sedang", hadir: { kepuasan: 5, kepercayaan: 4, stres: 5, supportKec: { id: "bintauna", val: 7 } }, wakil: { kepuasan: 2, kepercayaan: 2, cohesion: 4, supportKec: { id: "bintauna", val: 3 } } },
    { id: "inv_pinogaluman", title: "Dialog Warga Pesisir & Perbatasan Gorontalo", loc: "Dalapuli, Pinogaluman", urgency: "Sedang", hadir: { kepuasan: 6, kepercayaan: 5, stres: 6, supportKec: { id: "pinogaluman", val: 8 } }, wakil: { kepuasan: 2, kepercayaan: 2, cohesion: 4, supportKec: { id: "pinogaluman", val: 3 } } },
    { id: "inv_umkm", title: "Temu Pelaku UMKM & Pengrajin Kacang Goyang", loc: "Bolangitang Barat", urgency: "Sedang", hadir: { kepuasan: 5, kepercayaan: 4, stres: 4, supportKec: { id: "bolangitang_barat", val: 7 }, pad: 0.6 }, wakil: { kepuasan: 2, kepercayaan: 2, cohesion: 4, supportKec: { id: "bolangitang_barat", val: 3 } } },
    { id: "inv_pemuda", title: "Pembukaan Turnamen Sepak Bola Antar-Desa", loc: "Lapangan Kembar Boroko", urgency: "Rendah", hadir: { kepuasan: 5, kepercayaan: 3, stres: 3, supportKec: { id: "kaidipang", val: 5 } }, wakil: { kepuasan: 2, kepercayaan: 1, cohesion: 4 } },
    { id: "inv_dprd_dengar", title: "Rapat Dengar Pendapat Kesiapan APBD", loc: "Gedung DPRD Bolmut", urgency: "Tinggi", hadir: { kepuasan: 3, kepercayaan: 5, stres: 7, dprdAll: 5 }, wakil: { kepuasan: 1, kepercayaan: 1, cohesion: 5, dprdAll: 2 } },
    { id: "inv_stunting_rembuk", title: "Rembuk Stunting & Kesehatan Ibu-Anak", loc: "Aula Kantor Bupati", urgency: "Sedang", hadir: { kepuasan: 4, kepercayaan: 6, stres: 5, sector: { kesehatan: 4 } }, wakil: { kepuasan: 2, kepercayaan: 3, cohesion: 4, sector: { kesehatan: 2 } } }
  ];

  /* 12 Bupati Activities (Kerja & Pemulihan Stres Khas Bolmut) */
  const ACTIVITIES = [
    // Kinerja & Lapangan
    { id: "act_berkantor_desa", group: "kerja", icon: "🏕️", title: "Berkantor Sehari di Desa", desc: "Dengar langsung aspirasi warga & kepala desa di kecamatan dukungan terendah.", days: 1, cost: 0.4, personalCost: 0, eff: { kepuasan: 5, kepercayaan: 5, stres: 6, lowestKec: 9, sector: { birokrasi: 3 } } },
    { id: "act_sidak_layanan", group: "kerja", icon: "🏥", title: "Sidak RSUD & Puskesmas", desc: "Pastikan disiplin petugas, ketersediaan obat, dan keramahan layanan dasar.", days: 1, cost: 0.2, personalCost: 0, eff: { kepuasan: 4, kepercayaan: 5, stres: 5, opdAll: 2, sector: { kesehatan: 5, birokrasi: 3 } } },
    { id: "act_tinjau_jalan", group: "kerja", icon: "🛣️", title: "Tinjau Jalan Trans Sulawesi", desc: "Cek titik rawan longsor, PJU, dan jembatan bersama PUPR & Dishub.", days: 1, cost: 0.3, personalCost: 0, eff: { kepuasan: 4, kepercayaan: 4, stres: 5, sector: { infrastruktur: 5, ketertiban: 2 } } },
    { id: "act_dialog_petani", group: "kerja", icon: "🌾", title: "Dialog Petani & Nelayan", desc: "Dengar kendala pupuk, irigasi Sangkub, serta es & solar nelayan.", days: 1, cost: 0.3, personalCost: 0, eff: { kepuasan: 5, kepercayaan: 4, stres: 4, sector: { pertanian: 4, perikanan: 4 } } },
    { id: "act_forkopimda", group: "kerja", icon: "🤝", title: "Rapat Koordinasi Forkopimda", desc: "Selaraskan stabilitas keamanan, pangan, dan kompak bersama Wakil Bupati.", days: 1, cost: 0.2, personalCost: 0, eff: { kepuasan: 2, kepercayaan: 4, stres: 4, cohesion: 8, dprdAll: 3, sector: { ketertiban: 4 } } },
    { id: "act_promosi_wisata", group: "kerja", icon: "📸", title: "Promosi Wisata Batu Pinagut", desc: "Rekam konten potensi pantai & kuliner Bolmut untuk menarik wisatawan.", days: 1, cost: 0.6, personalCost: 0, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, pad: 1.5, sector: { pariwisata: 6, ekonomi: 3 } } },

    // Pemulihan Stres Khas Bolmut
    { id: "act_binarundak", group: "santai", icon: "Bamboo".toLowerCase() === "bamboo" ? "🍲" : "🍲", title: "Santap Binarundak & Sinandoi", desc: "Makan bersama keluarga dengan nasi bulu & daging bumbu bambu khas Bolmut.", days: 1, cost: 0, personalCost: 0.8, eff: { stres: -22, kepuasan: 1 } },
    { id: "act_senja_pinagut", group: "santai", icon: "🌅", title: "Senja di Pantai Batu Pinagut", desc: "Nikmati deburan ombak Laut Sulawesi sambil menyapa santai warga pesisir.", days: 1, cost: 0, personalCost: 0.3, eff: { stres: -20, kepuasan: 2, supportKec: { id: "kaidipang", val: 3 } } },
    { id: "act_keydupa", group: "santai", icon: "☕", title: "Ngopi & Kacang Goyang di Keydupa", desc: "Rehat sore di Taman Kota Keydupa sambil mendengar obrolan warga Boroko.", days: 0, cost: 0, personalCost: 0.2, oncePerWeek: true, eff: { stres: -10, kepuasan: 1 } },
    { id: "act_mancing", group: "santai", icon: "🎣", title: "Memancing di Pesisir Bintauna", desc: "Lepas penat dari rapat anggaran di atas perahu nelayan pagi hari.", days: 1, cost: 0, personalCost: 0.6, eff: { stres: -24, supportKec: { id: "bintauna", val: 2 } } },
    { id: "act_olahraga", group: "santai", icon: "🏃", title: "Olahraga Pagi Lapangan Kembar", desc: "Lari ringan & senam bersama komunitas pemuda agar tubuh kembali bugar.", days: 0, cost: 0, personalCost: 0, oncePerWeek: true, eff: { stres: -12, kepuasan: 1 } },
    { id: "act_cuti", group: "santai", icon: "🛋️", title: "Istirahat Penuh & Konsultasi Medis", desc: "Ambil jeda penuh seharian agar stres turun drastis dan terhindar dari kelelahan.", days: 1, cost: 0, personalCost: 1.5, eff: { stres: -36, kepercayaan: -1 } }
  ];

  /* 18 Fictional Warganet Comments (Kata Warganet Bolmut) */
  const WARGANET = [
    { id: "wg1", author: "@warga_boroko", loc: "Kaidipang", text: "Semoga antrean RSUD Boroko & stok obat makin rapi ya Pak/Bu Bupati. Kami mendukung penuh!" },
    { id: "wg2", author: "@anak_pinagut", loc: "Boroko Utara", text: "Pantai Batu Pinagut kalau akhir pekan ramai sekali, yuk tambah tempat sampah & parkir resmi biar makin cantik!" },
    { id: "wg3", author: "@nelayan_bintauna", loc: "Bintauna", text: "Pak/Bu, tolong tengok tambatan perahu di pantai kami, kalau ombak tinggi perahu susah sandar." },
    { id: "wg4", author: "@petani_sangkub", loc: "Sangkub", text: "Irigasi Sangkub lancar = Bolmut kenyang! Terima kasih kalau tahun ini jadi prioritas." },
    { id: "wg5", author: "@mama_dalapuli", loc: "Pinogaluman", text: "Hati-hati abrasi di dekat jalan desa kami ya Pemkab, makin dekat saja ombaknya." },
    { id: "wg6", author: "@pemuda_bohabak", loc: "Bolangitang Timur", text: "Harga kopra lagi seret, keren banget kalau Bolmut bisa bantu mesin olahan VCO atau akses pasar." },
    { id: "wg7", author: "@umkm_keydupa", loc: "Boroko", text: "Terima kasih Taman Keydupa makin hidup sore hari. Kacang goyang & dinangoi laris!" },
    { id: "wg8", author: "@wisata_sulut", loc: "Bolangitang Barat", text: "Pantai Tanjung Buaya cantik sekali! Akses jalannya kalau diperhalus pasti viral se-Sulut." },
    { id: "wg9", author: "@guru_huntuk", loc: "Bintauna", text: "Anak-anak tetap semangat belajar meski ruang kelas perlu perbaikan atap. Ditunggu kabar baiknya." },
    { id: "wg10", author: "@pasar_bolangitang", loc: "Bolangitang Barat", text: "Kalau hujan pasar tergenang, kasihan ibu-ibu pedagang sayur. Mohon drainase dibersihkan." },
    { id: "wg11", author: "@komunitas_bolmut", loc: "Kaidipang", text: "Transparansi APBD & penolakan belanja mobil mewah itu penting supaya kepercayaan warga makin kuat." },
    { id: "wg12", author: "@supir_trans", loc: "Sangkub", text: "Titik rawan longsor perbatasan timur tolong siagakan alat berat kalau musim hujan datang." },
    { id: "wg13", author: "@pelajar_kuala", loc: "Kaidipang", text: "Lampu jalan Boroko–Kuala kalau terang semua, pulang mengaji & bimbel jadi tenang." },
    { id: "wg14", author: "@ibu_binjeita", loc: "Bolangitang Timur", text: "Pantai Tinangoha masih asri banget, tinggal tambah kamar bilas & MCK bersih saja." },
    { id: "wg15", author: "@alumni_bolmut", loc: "Manado", text: "Bangga lihat beasiswa mahasiswa daerah terus jalan! Kelak kami siap pulang bangun kampung." },
    { id: "wg16", author: "@pemuda_ollot", loc: "Bolangitang Barat", text: "Semoga normalisasi sungai dikerjakan sebelum musim hujan puncak supaya Ollot aman banjir." },
    { id: "wg17", author: "@kader_posyandu", loc: "Pinogaluman", text: "Ayo bareng-bareng cegah stunting dengan ikan segar lokal khas pesisir Bolmut!" },
    { id: "wg18", author: "@warung_bintauna", loc: "Bintauna", text: "Digitalisasi QRIS di pasar membantu juga biar kembalian gampang dan PAD daerah naik." }
  ];

  /* Weekly Mission Templates */
  const WEEKLY_MISSIONS = [
    { id: "mis_resolve2", title: "Selesaikan minimal 2 masalah wilayah pekan ini", target: 2, type: "issues_resolved", reward: 40 },
    { id: "mis_approve2", title: "Tindak lanjuti 2 berkas persetujuan di meja kerja", target: 2, type: "approvals_done", reward: 35 },
    { id: "mis_reply2", title: "Balas 2 aspirasi warganet dengan bijak", target: 2, type: "warganet_replied", reward: 30 },
    { id: "mis_inspect1", title: "Lakukan 1 peninjauan lapangan sebelum memutuskan", target: 1, type: "inspections_done", reward: 40 },
    { id: "mis_activity1", title: "Jalankan 1 kegiatan kerja atau pemulihan stres", target: 1, type: "activities_done", reward: 30 }
  ];

  /* 16 Unlockable Badges (Lencana) */
  const BADGES = [
    { id: "bdg_first_step", icon: "🌟", name: "Hari Pertama di Boroko", desc: "Menyelesaikan masalah wilayah pertama Anda." },
    { id: "bdg_field", icon: "🧭", name: "Bupati Blusukan", desc: "Melakukan 3 kali tinjauan lapangan langsung." },
    { id: "bdg_integrity", icon: "🛡️", name: "Penjaga Integritas", desc: "Menolak/mengembalikan minimal 2 berkas rawan penyimpangan." },
    { id: "bdg_apbd", icon: "📜", name: "Arsitek APBD Rakyat", desc: "Berhasil mengesahkan KUA-PPAS di Rapat Paripurna DPRD." },
    { id: "bdg_trust75", icon: "🤝", name: "Dipercaya Warga", desc: "Mencapai tingkat kepercayaan publik ≥ 75%." },
    { id: "bdg_satis75", icon: "😊", name: "Favorit Rakyat", desc: "Mencapai tingkat kepuasan warga ≥ 75%." },
    { id: "bdg_all6", icon: "🗺️", name: "Jelajah 6 Kecamatan", desc: "Menangani isu atau mengunjungi seluruh 6 kecamatan Bolmut." },
    { id: "bdg_warganet", icon: "💬", name: "Responsif di Dunia Maya", desc: "Membalas minimal 5 komentar warganet Bolmut." },
    { id: "bdg_culinary", icon: "🍲", name: "Cinta Kuliner Lokal", desc: "Menikmati kegiatan santai khas Bolmut minimal 3 kali." },
    { id: "bdg_pad", icon: "💰", name: "Motor PAD Daerah", desc: "Realisasi PAD mencapai minimal 35% dari target tahunan." },
    { id: "bdg_dprd_ally", icon: "🏛️", name: "Sinergi Eksekutif-Legislatif", desc: "Melakukan 3 kali audiensi fraksi DPRD." },
    { id: "bdg_month1", icon: "📅", name: "1 Bulan Memimpin", desc: "Bertahan hingga Pekan 5 (Agustus 2027)." },
    { id: "bdg_quarter", icon: "🏆", name: "Triwulan Gemilang", desc: "Menjabat selama 12 pekan dengan kepuasan ≥ 65%." },
    { id: "bdg_sedekah", icon: "🤲", name: "Pemimpin Dermawan", desc: "Melakukan sedekah/bantuan pribadi minimal 2 kali." },
    { id: "bdg_opd", icon: "⚙️", name: "Penggerak Birokrasi", desc: "Mendisposisikan minimal 3 isu ke OPD terkait." },
    { id: "bdg_lhkpn", icon: "📋", name: "Taat LHKPN", desc: "Melaporkan LHKPN tepat waktu di tab Dompet." },
    { id: "bdg_wtp", icon: "🏅", name: "Peraih Opini WTP", desc: "Berhasil meraih opini WTP saat pemeriksaan BPK RI." },
    { id: "bdg_musim_barat", icon: "🌊", name: "Siaga Musim Barat", desc: "Melindungi nelayan & pesisir saat gelombang tinggi." },
    { id: "bdg_hut_bolmut", icon: "🎉", name: "Tuan Rumah HUT Bolmut", desc: "Menyelenggarakan HUT Kabupaten Bolmut (23 Mei)." },
    { id: "bdg_year1", icon: "🗓️", name: "Genap 1 Tahun Menjabat", desc: "Menuntaskan 48 pekan pertama memimpin Bolmut." },
    { id: "bdg_crisis_mgr", icon: "🧯", name: "Penakluk Krisis", desc: "Menangani minimal 3 krisis mendadak daerah." },
    { id: "bdg_realistis_80", icon: "👑", name: "Legenda Realistis", desc: "Menembus kepuasan warga ≥ 80% di mode Realistis." },
    { id: "bdg_rotasi", icon: "🔄", name: "Reformator Birokrasi", desc: "Melakukan rotasi/penyegaran kepala OPD." },
    { id: "bdg_antigrat", icon: "🚫", name: "Bupati Anti-Gratifikasi", desc: "Menolak tegas tawaran gratifikasi pribadi." }
  ];

  /* 4 Gratification Integrity Dilemmas (Dompet Tab) */
  const GRATIFICATION_OFFERS = [
    {
      id: "grat_jalan",
      title: "Bingkisan Rekanan Proyek Jalan",
      sender: "Kontraktor Pengaspalan",
      summary: "Seseorang menitipkan amplop 'uang terima kasih' senilai Rp15,0 juta usai lelang perbaikan jalan kabupaten.",
      amount: 15.0
    },
    {
      id: "grat_izin",
      title: "Amplop Percepatan Izin Usaha",
      sender: "Perantara Investor Luar",
      summary: "Tawaran dana pribadi Rp12,0 juta agar berkas rekomendasi usaha pesisir didahulukan tanpa antrean verifikasi.",
      amount: 12.0
    },
    {
      id: "grat_alat",
      title: "Komisi Pengadaan Alat Kantor",
      sender: "Vendor Swasta",
      summary: "Tawaran potongan pribadi Rp10,0 juta apabila OPD diarahkan memilih paket produk vendor tersebut.",
      amount: 10.0
    },
    {
      id: "grat_lahan",
      title: "Hadiah Liburan dari Broker Lahan",
      sender: "Makelar Tanah",
      summary: "Tawaran fasilitas akomodasi bernilai Rp18,0 juta untuk mendukung rencana perubahan tata ruang kawasan pantai.",
      amount: 18.0
    }
  ];

  /* 6 Breaking News Crises grounded in real Bolmut challenges (NO perfect choice!) */
  const CRISES = [
    {
      id: "crs_transfer_pusat",
      icon: "🏦",
      tag: "Krisis Fiskal",
      title: "Penundaan Dana Transfer Pusat (DAU/DAK)",
      summary: "Karena porsi PAD masih kecil dibanding dana transfer pusat, penundaan pencairan menekan likuiditas proyek daerah pekan ini. Tidak ada opsi tanpa pengorbanan!",
      choices: [
        { label: "Potong belanja operasional & tunda proyek fisik", desc: "Kas aman, namun layanan dan kepuasan warga ikut melambat.", days: 0, cost: 0, eff: { kepuasan: -3, kepercayaan: 2, kas: 1.8, stres: 5, sector: { infrastruktur: -2 } } },
        { label: "Genjot penagihan retribusi & pajak daerah cepat", desc: "Menutup celah kas, tetapi memicu keluhan sebagian pelaku usaha.", days: 1, cost: 0.2, eff: { kepuasan: -4, kepercayaan: -1, kas: 2.8, pad: 1.6, stres: 6, sector: { ekonomi: -2 } } },
        { label: "Gunakan cadangan kas daerah untuk menjaga proyek", desc: "Kepuasan publik terjaga, namun kas operasional terkuras dalam.", days: 0, cost: 4.0, eff: { kepuasan: 1, kepercayaan: 2, stres: 4 } }
      ]
    },
    {
      id: "crs_rsud_viral",
      icon: "🏥",
      tag: "Krisis Layanan Viral",
      title: "Keluhan Air Keruh & Antrean RSUD Viral di Medsos",
      summary: "Video keluhan pasien soal air keruh di RSUD Bolmut ramai dibagikan warganet Sulut. Publik menuntut tindakan cepat dan jujur hari ini.",
      choices: [
        { label: "Sidak langsung, flushing pipa & konferensi pers terbuka", desc: "Kepercayaan naik karena transparan, walau kepuasan tergerus sesaat.", days: 1, cost: 1.4, eff: { kepuasan: -1, kepercayaan: 4, stres: 7, sector: { kesehatan: 5 } } },
        { label: "Copot pejabat teknis tanpa perbaiki jaringan pipa", desc: "Terlihat tegas sesaat, namun warga kecewa masalah air belum beres.", days: 0, cost: 0.3, eff: { kepuasan: -3, kepercayaan: -4, stres: 4, sector: { birokrasi: -2 } } },
        { label: "Kirim klarifikasi tertulis saja & tahan anggaran", desc: "Hemat kas, tetapi publik menilai pemerintah defensif.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -6, stres: 3, sector: { kesehatan: -3 } } }
      ]
    },
    {
      id: "crs_komoditas",
      icon: "🥥",
      tag: "Krisis Ekonomi Rakyat",
      title: "Anjloknya Harga Kakao, Kopra & Cengkih Serentak",
      summary: "Fluktuasi harga komoditas global memukul petani di Bolangitang Timur, Pinogaluman, hingga Bintauna karena mayoritas masih dijual bahan mentah.",
      choices: [
        { label: "Intervensi serap hasil panen lewat BUMD & subsidi angkut", desc: "Menahan kejatuhan ekonomi warga, tetapi membebani kas daerah.", days: 1, cost: 3.2, eff: { kepuasan: 2, kepercayaan: 3, stres: 6, sector: { pertanian: 4 } } },
        { label: "Fokus pelatihan hilirisasi & rumah fermentasi", desc: "Kuat untuk jangka panjang, tapi warga kurang puas jangka pendek.", days: 1, cost: 1.2, eff: { kepuasan: -2, kepercayaan: 2, stres: 4, sector: { pertanian: 5, ekonomi: 5 } } },
        { label: "Lepas mengikuti mekanisme harga pasar bebas", desc: "Kas aman, namun kepuasan dan dukungan petani jatuh.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -5, stres: 2, allKec: -3, sector: { pertanian: -4, ekonomi: -3 } } }
      ]
    },
    {
      id: "crs_banjir_abrasi",
      icon: "🌧️",
      tag: "Krisis Bencana",
      title: "Banjir Luapan Sungai & Abrasi di 2 Kecamatan",
      summary: "Hujan ekstrem dan pasang laut merendam akses jalan serta beberapa pemukiman pesisir secara bersamaan.",
      choices: [
        { label: "Tetapkan tanggap darurat & kerahkan anggaran penuh", desc: "Keselamatan warga terjaga, tetapi kas dan tenaga terkuras tajam.", days: 1, cost: 3.6, eff: { kepuasan: 1, kepercayaan: 4, stres: 9, sector: { lingkungan: 5, ketertiban: 3 } } },
        { label: "Fokus evakuasi & dapur umum terbatas", desc: "Melindungi jiwa namun perbaikan fisik harus menunggu.", days: 1, cost: 1.5, eff: { kepuasan: -2, kepercayaan: 1, stres: 6, sector: { lingkungan: 2 } } },
        { label: "Tunggu bantuan BPBD Provinsi", desc: "Kas tidak berkurang, tetapi kritik publik sangat keras.", days: 0, cost: 0, eff: { kepuasan: -7, kepercayaan: -7, stres: 3, allKec: -3, sector: { lingkungan: -4 } } }
      ]
    },
    {
      id: "crs_inflasi_pangan",
      icon: "🌶️",
      tag: "Krisis Harga Pangan",
      title: "Lonjakan Harga Beras & Cabai Menjelang Hari Raya",
      summary: "Gangguan pasokan regional membuat harga kebutuhan pokok naik drastis di pasar-pasar Boroko, Bolangitang, dan Bintauna.",
      choices: [
        { label: "Gelar operasi pasar murah di seluruh 6 kecamatan", desc: "Beban warga langsung turun, tapi menguras kas daerah.", days: 1, cost: 2.5, eff: { kepuasan: 2, kepercayaan: 3, stres: 6, allKec: 2, sector: { ekonomi: 3 } } },
        { label: "Sidak distributor & awasi rantai pasok", desc: "Hemat anggaran & tegas, namun efek harga butuh waktu.", days: 1, cost: 0.7, eff: { kepuasan: -1, kepercayaan: 3, stres: 5, sector: { ketertiban: 3 } } },
        { label: "Terbitkan imbauan belanja bijak saja", desc: "Warga kecewa karena harga tetap tinggi di pasar.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -4, stres: 2, sector: { ekonomi: -3 } } }
      ]
    },
    {
      id: "crs_interpelasi_dprd",
      icon: "⚖️",
      tag: "Krisis Politik DPRD",
      title: "Kritik Tajam & Wacana Hak Interpelasi DPRD",
      summary: "Beberapa fraksi mempertanyakan lambatnya perbaikan jalan rusak dan pemerataan program antar-kecamatan.",
      choices: [
        { label: "Buka forum transparansi & revisi prioritas bersama", desc: "Dukungan DPRD pulih, namun beberapa rencana lama harus dikompromikan.", days: 1, cost: 0.7, eff: { kepuasan: -2, kepercayaan: 3, stres: 6, dprdAll: 10, sector: { birokrasi: 3 } } },
        { label: "Akomodasi usulan proyek dapil dari fraksi", desc: "Dukungan politik aman cepat, tapi menekan kas & integritas.", days: 0, cost: 2.6, eff: { kepuasan: -1, kepercayaan: -2, integritas: -5, stres: 4, dprdAll: 13 } },
        { label: "Hadapi terbuka tanpa kompromi anggaran", desc: "Integritas menguat, namun hubungan DPRD membeku.", days: 0, cost: 0, eff: { kepuasan: -1, integritas: 4, stres: 7, dprdAll: -9 } }
      ]
    }
  ];

  /* Helper to avoid "Desa Kel. Bintauna" */
  function locName(d) {
    return /^Kel\./i.test(d) ? d : `Desa ${d}`;
  }

  /* 15 Dynamic Procedural Templates across real Bolmut villages */
  const DYNAMIC_TEMPLATES = [
    {
      tplId: "dyn_abrasi", category: "darurat", tag: "coastal", recommendedOpd: "bpbd", sectorKey: "lingkungan",
      legalRef: "UU 24/2007 tentang Penanggulangan Bencana",
      title: (d) => `Gelombang Pasang & Rob di Pesisir ${d}`,
      summary: (d, k) => `Pasang laut di ${locName(d)} (Kec. ${k}) menggenangi halaman rumah dan perahu nelayan. Warga berharap tanggul penahan cepat dipasang.`,
      inspectHint: "Karung geobag & bronjong di titik terdalam paling cepat meredam rob sebelum konstruksi permanen.",
      choices: [
        { label: "Bangun penahan rob darurat & siagakan BPBD", desc: "Amankan pemukiman pesisir secara cepat dan terukur.", days: 1, cost: 1.9, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 4, support: 8, sector: { lingkungan: 6, ketertiban: 3 } } },
        { label: "Salurkan bantuan logistik & pompa genangan", desc: "Mengurangi dampak sesaat bagi warga terdampak.", days: 1, cost: 0.9, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { lingkungan: 2 } } },
        { label: "Catat dalam usulan prioritas Musrenbang depan", desc: "Hemat kas saat ini, tetapi kecemasan warga bertahan.", days: 0, cost: 0.1, eff: { kepuasan: -1, kepercayaan: 1, stres: 1, support: -2, sector: { lingkungan: -1 } } },
        { label: "Tunggu air surut alami tanpa intervensi", desc: "Respons lambat memicu kritik masyarakat pesisir.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 1, support: -5, sector: { lingkungan: -3 } } }
      ]
    },
    {
      tplId: "dyn_nelayan", category: "ekonomi", tag: "coastal", recommendedOpd: "perikanan", sectorKey: "perikanan",
      legalRef: "UU 7/2016 Pemberdayaan Nelayan",
      title: (d) => `Antrean Solar & Es bagi Nelayan ${d}`,
      summary: (d, k) => `Nelayan di ${d}, Kec. ${k}, kesulitan mendapatkan pasokan es balok & BBM bersubsidi saat musim ikan sedang melimpah.`,
      inspectHint: "Koordinasi kuota resmi SPBN/Pertamina plus fasilitas cool box koperasi langsung memulihkan trip melaut.",
      choices: [
        { label: "Fasilitasi kuota BBM resmi & pinjamkan cool box", desc: "Kolaborasi Dinas Perikanan & koperasi nelayan setempat.", days: 1, cost: 1.6, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 3, support: 8, sector: { perikanan: 7, ekonomi: 5 }, pad: 1.3 } },
        { label: "Subsidi distribusi es dari pusat kabupaten", desc: "Membantu cepat pekan ini meski biaya berulang.", days: 1, cost: 0.8, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 5, sector: { perikanan: 3 } } },
        { label: "Bentuk posko pendataan kartu nelayan", desc: "Tertib administrasi, tapi pasokan belum segera naik.", days: 1, cost: 0.2, eff: { kepuasan: 2, kepercayaan: 3, stres: 2, support: 2, sector: { birokrasi: 2 } } },
        { label: "Serahkan sepenuhnya kepada distributor swasta", desc: "Harga melambung dan hasil tangkap menurun.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 1, support: -5, sector: { perikanan: -3 } } }
      ]
    },
    {
      tplId: "dyn_irigasi", category: "ekonomi", tag: "agri", recommendedOpd: "pertanian", sectorKey: "pertanian",
      legalRef: "UU 19/2013 Perlindungan Petani",
      title: (d) => `Sedimentasi Saluran Tani di ${d}`,
      summary: (d, k) => `Saluran air menuju kebun dan sawah warga di ${locName(d)} (${k}) menyempit oleh lumpur sehingga mengancam hasil panen.`,
      inspectHint: "Pembersihan padat karya bersama kelompok tani sekaligus perbaikan pintu air memberi hasil paling awet.",
      choices: [
        { label: "Normalisasi saluran & perbaiki pintu air bersama P3A", desc: "Aliran air kembali deras untuk seluruh kelompok tani.", days: 1, cost: 1.8, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 3, support: 8, sector: { pertanian: 8, infrastruktur: 4 }, pad: 1.2 } },
        { label: "Bantu pompa air sementara bagi titik terjauh", desc: "Menyelamatkan tanaman terdekat untuk sementara waktu.", days: 1, cost: 0.9, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { pertanian: 4 } } },
        { label: "Dorong kerja bakti desa tanpa alat berat", desc: "Kompak namun pengerukan lumpur dalam belum tuntas.", days: 0, cost: 0.2, eff: { kepuasan: 2, kepercayaan: 2, stres: 2, support: 2, sector: { pertanian: 1 } } },
        { label: "Tunda pengerukan sampai musim kemarau depan", desc: "Produksi pangan lokal berisiko merosot.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 0, support: -5, sector: { pertanian: -4 } } }
      ]
    },
    {
      tplId: "dyn_kopra", category: "ekonomi", tag: "agri", recommendedOpd: "perindagkop", sectorKey: "ekonomi",
      legalRef: "Program Hilirisasi Komoditas Desa",
      title: (d) => `Pelatihan Olahan Kelapa & Jagung di ${d}`,
      summary: (d, k) => `Petani ${d} (Kec. ${k}) mengeluhkan margin tipis karena hasil panen hanya dijual mentah tanpa pengemasan.`,
      inspectHint: "Bantuan mesin pengering/pengemas sederhana lewat BumDes langsung mengangkat harga jual warga.",
      choices: [
        { label: "Beri mesin olahan ringan & fasilitasi izin PIRT/Halal", desc: "Mendorong produk lokal menembus toko & pasar Sulut.", days: 1, cost: 1.5, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 3, support: 8, sector: { ekonomi: 7, pertanian: 4 }, pad: 1.4 } },
        { label: "Gelar bazar produk lokal di alun-alun kecamatan", desc: "Promosi ramai namun daya tampung masih terbatas.", days: 1, cost: 0.6, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 5, sector: { ekonomi: 3 } } },
        { label: "Adakan penyuluhan manajemen usaha daring", desc: "Menambah wawasan tanpa dukungan alat produksi.", days: 1, cost: 0.3, eff: { kepuasan: 2, kepercayaan: 3, stres: 2, support: 2, sector: { ekonomi: 2 } } },
        { label: "Biarkan petani menjual hasil panen seperti biasa", desc: "Nilai tambah desa tidak berkembang.", days: 0, cost: 0, eff: { kepuasan: -2, kepercayaan: -2, stres: 0, support: -3, sector: { ekonomi: -2 } } }
      ]
    },
    {
      tplId: "dyn_posyandu", category: "layanan", tag: null, recommendedOpd: "dinkes", sectorKey: "kesehatan",
      legalRef: "Perpres 72/2021 Layanan Gizi & Ibu-Anak",
      title: (d) => `Alat Timbang & Obat Dasar Posyandu ${d}`,
      summary: (d, k) => `Kader kesehatan di ${d} (${k}) melaporkan beberapa alat timbang bayi sudah tidak akurat dan stok vitamin menipis.`,
      inspectHint: "Paket antropometri standar + edukasi gizi ikan segar Bolmut langsung memulihkan kepercayaan ibu-ibu.",
      choices: [
        { label: "Lengkapi alat antropometri & paket gizi ikan lokal", desc: "Dinkes menyalurkan perlengkapan penuh bulan ini.", days: 1, cost: 1.2, best: true, eff: { kepuasan: 7, kepercayaan: 7, stres: 3, support: 8, sector: { kesehatan: 8 } } },
        { label: "Distribusi vitamin & PMT kering sementara", desc: "Cepat membantu gizi anak meski alat belum baru.", days: 1, cost: 0.6, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { kesehatan: 4 } } },
        { label: "Gunakan alat pinjaman dari desa tetangga", desc: "Menghemat kas tetapi jadwal Posyandu jadi padat.", days: 0, cost: 0.1, eff: { kepuasan: 1, kepercayaan: 1, stres: 1, support: 1, sector: { kesehatan: 1 } } },
        { label: "Tunda pengadaan hingga tahun depan", desc: "Risiko data tumbuh kembang anak tidak akurat.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -5, stres: 0, support: -5, sector: { kesehatan: -4 } } }
      ]
    },
    {
      tplId: "dyn_sekolah", category: "layanan", tag: null, recommendedOpd: "dikbud", sectorKey: "pendidikan",
      legalRef: "Mandat Pendidikan Wajib ≥ 20% APBD",
      title: (d) => `Sanitasi & Buku Bacaan Sekolah di ${d}`,
      summary: (d, k) => `Guru di ${d} (Kec. ${k}) mengusulkan perbaikan toilet sekolah serta tambahan buku literasi bagi siswa SD/SMP.`,
      inspectHint: "Toilet bersih + pojok baca lokal meningkatkan kenyamanan belajar dan kehadiran murid secara signifikan.",
      choices: [
        { label: "Perbaiki sanitasi sekolah & kirim paket buku literasi", desc: "Lingkungan belajar sehat dan semangat membaca naik.", days: 1, cost: 1.5, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 3, support: 8, sector: { pendidikan: 8, kesehatan: 2 } } },
        { label: "Kirim buku bekas layak pakai & pembersihan rutin", desc: "Hemat anggaran namun perbaikan toilet belum tuntas.", days: 1, cost: 0.4, eff: { kepuasan: 3, kepercayaan: 3, stres: 2, support: 3, sector: { pendidikan: 3 } } },
        { label: "Minta dukungan komite sekolah sementara", desc: "Bisa membantu kecil tapi membebani orang tua.", days: 0, cost: 0.1, eff: { kepuasan: -1, kepercayaan: -1, stres: 1, support: -2, sector: { pendidikan: -1 } } },
        { label: "Abaikan usulan sampai evaluasi semester", desc: "Orang tua menilai pendidikan kurang diprioritaskan.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 0, support: -5, sector: { pendidikan: -4 } } }
      ]
    },
    {
      tplId: "dyn_jalan", category: "layanan", tag: null, recommendedOpd: "pupr", sectorKey: "infrastruktur",
      legalRef: "UU 23/2014 Urusan Jalan Kabupaten",
      title: (d) => `Lubang Jalan & Gorong-Gorong ${locName(d)}`,
      summary: (d, k) => `Beberapa titik jalan utama menuju ${d} (${k}) berlubang dan tergenang sehingga rawan bagi pengendara motor.`,
      inspectHint: "Penambalan hotmix/sirtu padat bersama pembersihan got bahu jalan membuat perbaikan jauh lebih awet.",
      choices: [
        { label: "Tambal jalan berlubang & benahi gorong-gorong", desc: "Tim reaksi cepat PUPR bekerja minggu ini.", days: 1, cost: 1.9, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 4, support: 8, sector: { infrastruktur: 7, ketertiban: 3 } } },
        { label: "Timbun sirtu sementara agar rata dilalui", desc: "Cukup aman saat cuaca cerah, kurang tahan hujan.", days: 1, cost: 0.6, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { infrastruktur: 3 } } },
        { label: "Pasang rambu peringatan di titik lubang dalam", desc: "Mengurangi kecelakaan tanpa menyelesaikan kerusakan.", days: 0, cost: 0.1, eff: { kepuasan: 0, kepercayaan: 1, stres: 1, support: 0, sector: { ketertiban: 2 } } },
        { label: "Tunda perbaikan ke anggaran tahun depan", desc: "Kerusakan makin melebar dan dikeluhkan warga.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 1, support: -6, sector: { infrastruktur: -4 } } }
      ]
    },
    {
      tplId: "dyn_air", category: "layanan", tag: null, recommendedOpd: "perkim", sectorKey: "infrastruktur",
      legalRef: "Standar Pelayanan Air Minum Daerah",
      title: (d) => `Krisis Debit Air Bersih Warga ${d}`,
      summary: (d, k) => `Tekanan air bersih di ${locName(d)} (Kec. ${k}) melemah akibat pipa tersumbat dan bak penampungan perlu dikuras.`,
      inspectHint: "Kuras reservoir + penggantian katup serta tangki air gratis menjaga kenyamanan warga selama perbaikan.",
      choices: [
        { label: "Perbaiki jaringan & kirim mobil tangki air gratis", desc: "Aksi cepat Perkim, Perumda, dan BPBD.", days: 1, cost: 1.7, best: true, eff: { kepuasan: 8, kepercayaan: 7, stres: 4, support: 8, sector: { infrastruktur: 5, kesehatan: 5 } } },
        { label: "Kirim tangki air darurat 3 hari berturut-turut", desc: "Menolong warga segera sambil tunggu jadwal teknisi.", days: 1, cost: 0.7, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { kesehatan: 2 } } },
        { label: "Atur jadwal pengaliran bergilir antar-dusun", desc: "Mengurangi keluhan kaget tanpa tambah debit.", days: 0, cost: 0.1, eff: { kepuasan: -1, kepercayaan: 1, stres: 1, support: -1, sector: { birokrasi: 1 } } },
        { label: "Minta warga menghemat air sendiri", desc: "Publik menilai layanan dasar diabaikan.", days: 0, cost: 0, eff: { kepuasan: -6, kepercayaan: -5, stres: 1, support: -6, sector: { kesehatan: -3 } } }
      ]
    },
    {
      tplId: "dyn_sampah", category: "sosial", tag: null, recommendedOpd: "dlh", sectorKey: "lingkungan",
      legalRef: "UU 18/2008 Pengelolaan Sampah",
      title: (d) => `Penanganan Sampah Plastik di ${d}`,
      summary: (d, k) => `Tumpukan sampah rumah tangga mulai mengganggu pemandangan & selokan di sekitar ${locName(d)} (${k}).`,
      inspectHint: "Menyiapkan bak terpilah dan jadwal angkut rutin DLH langsung mengembalikan lingkungan bersih.",
      choices: [
        { label: "Sediakan bak pilah & jadwalkan truk DLH rutin", desc: "Mendukung gerakan Bolmut Bersih dan Bank Sampah.", days: 1, cost: 1.1, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 3, support: 7, sector: { lingkungan: 8 } } },
        { label: "Angkut sekaligus lewat armada sewaan", desc: "Bersih cepat, meski berpotensi menumpuk kembali.", days: 1, cost: 0.5, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { lingkungan: 3 } } },
        { label: "Edaran larangan buang sampah sembarangan", desc: "Bagus untuk edukasi, tapi fasilitas belum ada.", days: 0, cost: 0.1, eff: { kepuasan: 1, kepercayaan: 1, stres: 1, support: 0, sector: { ketertiban: 2 } } },
        { label: "Biarkan desa membakar sampah sendiri", desc: "Polusi asap merugikan kesehatan warga.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 0, support: -4, sector: { lingkungan: -4 } } }
      ]
    },
    {
      tplId: "dyn_pju", category: "sosial", tag: null, recommendedOpd: "dishub", sectorKey: "ketertiban",
      legalRef: "UU 22/2009 Keselamatan Jalan",
      title: (d) => `Penerangan Jalan Malam ${locName(d)}`,
      summary: (d, k) => `Warga di jalur masuk ${locName(d)} (Kec. ${k}) mengeluhkan ruas jalan gelap gulita selepas magrib.`,
      inspectHint: "Lampu LED tenaga surya menghemat anggaran listrik dan menyala stabil walau jaringan padam.",
      choices: [
        { label: "Pasang titik LED tenaga surya di ruas rawan", desc: "Meningkatkan rasa aman dan aktivitas ekonomi malam.", days: 1, cost: 1.2, best: true, eff: { kepuasan: 7, kepercayaan: 5, stres: 3, support: 7, sector: { ketertiban: 6, infrastruktur: 4 } } },
        { label: "Ganti lampu mati dengan suku cadang stok lama", desc: "Lebih murah, tapi perlu perawatan lebih sering.", days: 1, cost: 0.4, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 4, sector: { ketertiban: 3 } } },
        { label: "Pasang stiker reflektor di tikungan gelap", desc: "Hanya membantu pantulan cahaya kendaraan.", days: 0, cost: 0.1, eff: { kepuasan: 1, kepercayaan: 1, stres: 1, support: 1, sector: { ketertiban: 1 } } },
        { label: "Biarkan warga memasang lampu teras sendiri", desc: "Tidak merata & rawan kecelakaan malam.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -3, stres: 0, support: -4, sector: { ketertiban: -3 } } }
      ]
    },
    {
      tplId: "dyn_digital", category: "layanan", tag: null, recommendedOpd: "diskominfo", sectorKey: "birokrasi",
      legalRef: "Program Sistem Pemerintahan Berbasis Elektronik",
      title: (d) => `Layanan Kependudukan & Sinyal ${locName(d)}`,
      summary: (d, k) => `Warga ${d} (${k}) sering bolak-balik ke ibu kota kecamatan karena koneksi layanan daring di kantor desa tersendat.`,
      inspectHint: "Jemput bola layanan Dukcapil + penguat sinyal WiFi balai desa memangkas waktu & biaya warga.",
      choices: [
        { label: "Buka layanan keliling & pasang WiFi balai desa", desc: "Urusan KTP/KK cepat selesai tanpa ongkos jauh.", days: 1, cost: 1.3, best: true, eff: { kepuasan: 8, kepercayaan: 7, stres: 3, support: 8, sector: { birokrasi: 8, pendidikan: 2 } } },
        { label: "Jadwalkan petugas jemput bola sebulan sekali", desc: "Cukup membantu namun warga tetap menunggu jadwal.", days: 1, cost: 0.5, eff: { kepuasan: 4, kepercayaan: 4, stres: 2, support: 4, sector: { birokrasi: 4 } } },
        { label: "Kirim surat keluhan kualitas jaringan ke operator", desc: "Langkah awal baik tetapi hasilnya lambat.", days: 0, cost: 0.1, eff: { kepuasan: 1, kepercayaan: 2, stres: 1, support: 1, sector: { birokrasi: 1 } } },
        { label: "Minta warga mengurus langsung ke Boroko", desc: "Menambah beban ongkos warga desa jauh.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 0, support: -5, sector: { birokrasi: -3 } } }
      ]
    },
    {
      tplId: "dyn_wisata", category: "ekonomi", tag: "coastal", recommendedOpd: "dispar", sectorKey: "pariwisata",
      legalRef: "Perda Kepariwisataan Kabupaten Bolmut",
      title: (d) => `Promosi Wisata & UMKM Pesisir ${d}`,
      summary: (d, k) => `Anak muda di ${d} (${k}) mulai merintis spot wisata & kuliner pantai, namun butuh papan informasi serta penataan lapak.`,
      inspectHint: "Pendampingan Sadar Wisata + lapak tertata rapi memicu kenaikan kunjungan akhir pekan dan PAD.",
      choices: [
        { label: "Dukung penataan lapak, penunjuk arah & promosi", desc: "Menggerakkan ekonomi kreatif pemuda pesisir.", days: 1, cost: 1.3, best: true, eff: { kepuasan: 7, kepercayaan: 5, stres: 2, support: 8, sector: { pariwisata: 8, ekonomi: 5 }, pad: 1.5 } },
        { label: "Promosikan lewat akun media sosial Pemkab", desc: "Murah & cepat viral meski fasilitas belum lengkap.", days: 0, cost: 0.2, eff: { kepuasan: 4, kepercayaan: 3, stres: 1, support: 4, sector: { pariwisata: 4 } } },
        { label: "Bentuk kelompok sadar wisata (Pokdarwis)", desc: "Membangun fondasi kelembagaan lokal.", days: 1, cost: 0.4, eff: { kepuasan: 3, kepercayaan: 3, stres: 2, support: 4, sector: { pariwisata: 3 } } },
        { label: "Tunda dukungan hingga ada investor besar", desc: "Antusiasme anak muda lokal meredup.", days: 0, cost: 0, eff: { kepuasan: -3, kepercayaan: -2, stres: 0, support: -4, sector: { pariwisata: -2 } } }
      ]
    },
    {
      tplId: "dyn_umkm_modal", category: "ekonomi", tag: null, recommendedOpd: "perindagkop", sectorKey: "ekonomi",
      legalRef: "Program Pemberdayaan Usaha Mikro Daerah",
      title: (d) => `Lesunya Pasar Mingguan & Lapak UMKM ${d}`,
      summary: (d, k) => `Pedagang kecil di ${locName(d)} (${k}) mengeluhkan lapak sempit dan kurangnya pembeli pada hari pasaran.`,
      inspectHint: "Kanopi sederhana + pembayaran QRIS bersama Bapenda membuat pasar lebih nyaman dan tertib.",
      choices: [
        { label: "Pasang tenda rapi, penerangan & sosialisasi QRIS", desc: "Pembeli nyaman dan retribusi pasar tercatat bersih.", days: 1, cost: 1.4, best: true, eff: { kepuasan: 7, kepercayaan: 6, stres: 3, support: 8, sector: { ekonomi: 7 }, pad: 1.2 } },
        { label: "Adakan lomba kuliner tradisional saat hari pasar", desc: "Ramai sesaat dan mengangkat kuliner khas lokal.", days: 1, cost: 0.6, eff: { kepuasan: 4, kepercayaan: 3, stres: 2, support: 5, sector: { ekonomi: 4, pariwisata: 2 } } },
        { label: "Keringanan retribusi sementara bagi pedagang kecil", desc: "Meringankan beban, tapi kas retribusi berkurang.", days: 0, cost: 0.3, eff: { kepuasan: 4, kepercayaan: 3, stres: 1, support: 4, sector: { ekonomi: 2 } } },
        { label: "Biarkan pengelola pasar berjalan apa adanya", desc: "Minat belanja masyarakat makin menurun.", days: 0, cost: 0, eff: { kepuasan: -3, kepercayaan: -3, stres: 0, support: -4, sector: { ekonomi: -3 } } }
      ]
    },
    {
      tplId: "dyn_bencana", category: "darurat", tag: "inland", recommendedOpd: "bpbd", sectorKey: "lingkungan",
      legalRef: "UU 24/2007 Kesiapsiagaan Bencana",
      title: (d) => `Pohon Tumbang & Akses Dusun ${d} Tertutup`,
      summary: (d, k) => `Angin kencang malam tadi menumbangkan dua pohon besar yang menutup akses kendaraan di ${d} (${k}).`,
      inspectHint: "Pembersihan cepat BPBD-Satpol PP sekaligus pemangkasan pohon rawan di sepanjang jalur mencegah kejadian ulang.",
      choices: [
        { label: "Bersihkan jalur & pangkas pohon rawan sekitar", desc: "Tim gabungan BPBD, DLH, dan Satpol PP bergerak cepat.", days: 1, cost: 0.9, best: true, eff: { kepuasan: 8, kepercayaan: 6, stres: 3, support: 8, sector: { ketertiban: 5, lingkungan: 5 } } },
        { label: "Buka akses separuh jalan dengan gergaji manual", desc: "Motor bisa lewat namun mobil barang masih tertahan.", days: 0, cost: 0.2, eff: { kepuasan: 3, kepercayaan: 2, stres: 2, support: 3, sector: { ketertiban: 2 } } },
        { label: "Pasang rambu pengalihan arus sementara", desc: "Aman bagi pengendara tapi akses warga memutar.", days: 0, cost: 0.1, eff: { kepuasan: 0, kepercayaan: 1, stres: 1, support: 0, sector: { ketertiban: 1 } } },
        { label: "Tunggu swadaya warga desa setempat", desc: "Respons pemerintah dinilai kurang sigap.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -4, stres: 1, support: -5, sector: { ketertiban: -3 } } }
      ]
    },
    {
      tplId: "dyn_pemuda", category: "sosial", tag: null, recommendedOpd: "dispora", sectorKey: "ketertiban",
      legalRef: "Program Pembinaan Pemuda & Olahraga Daerah",
      title: (d) => `Aspirasi Sarana Olahraga Pemuda ${d}`,
      summary: (d, k) => `Karang taruna ${d} (Kec. ${k}) meminta dukungan perbaikan lapangan voli/futsal agar kegiatan pemuda lebih positif.`,
      inspectHint: "Dukungan alat olahraga & perbaikan garis lapangan merangkul energi pemuda untuk menjaga keamanan desa.",
      choices: [
        { label: "Perbaiki lapangan & gelar liga persahabatan desa", desc: "Meningkatkan kekompakan dan ketertiban lingkungan.", days: 1, cost: 1.0, best: true, eff: { kepuasan: 7, kepercayaan: 5, stres: 2, support: 8, sector: { ketertiban: 5, ekonomi: 2 } } },
        { label: "Salurkan bantuan bola, net & seragam olahraga", desc: "Praktis dan langsung digunakan sore ini.", days: 0, cost: 0.4, eff: { kepuasan: 4, kepercayaan: 3, stres: 1, support: 5, sector: { ketertiban: 2 } } },
        { label: "Arahkan pengajuan melalui Dana Desa tahun depan", desc: "Hemat kas kabupaten tapi pemuda kecewa menunggu.", days: 0, cost: 0, eff: { kepuasan: -1, kepercayaan: 0, stres: 0, support: -1, sector: { birokrasi: 1 } } },
        { label: "Tolak karena dianggap bukan prioritas mendesak", desc: "Kurang dukungan bagi kegiatan positif generasi muda.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -3, stres: 0, support: -4, sector: { ketertiban: -2 } } }
      ]
    }
  ];

  /* Safe outer map offsets so pins avoid center kecamatan label text */
  const SAFE_PIN_OFFSETS = [
    { dx: -44, dy: -46 },
    { dx: 40, dy: -48 },
    { dx: -40, dy: 62 },
    { dx: 42, dy: 60 },
    { dx: -52, dy: 2 },
    { dx: 52, dy: -4 }
  ];

  function generateDynamicIssue(kecId, seq, lowSectorKey, recentTplIds) {
    const D = BolmutSim.Data;
    const k = D.getKecamatan(kecId);
    const blocked = new Set(recentTplIds || []);
    // Prefer template matching low sector & not recently used
    let pool = lowSectorKey ? DYNAMIC_TEMPLATES.filter((t) => t.sectorKey === lowSectorKey && !blocked.has(t.tplId)) : [];
    if (!pool.length) pool = DYNAMIC_TEMPLATES.filter((t) => !blocked.has(t.tplId));
    if (!pool.length) pool = DYNAMIC_TEMPLATES;
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    const desa = D.randomDesa(kecId, tpl.tag);
    const off = SAFE_PIN_OFFSETS[seq % SAFE_PIN_OFFSETS.length];

    return {
      id: `dyn_${seq}_${tpl.tplId}`,
      tplId: tpl.tplId,
      isDynamic: true,
      kecamatanId: kecId,
      desa: desa,
      category: tpl.category,
      title: tpl.title(desa, k.name),
      summary: tpl.summary(desa, k.name),
      recommendedOpd: tpl.recommendedOpd,
      legalRef: tpl.legalRef,
      mapOffset: { dx: off.dx, dy: off.dy },
      inspectHint: tpl.inspectHint,
      inspected: false,
      choices: tpl.choices.map((c) => ({ ...c, eff: { ...c.eff, sector: c.eff.sector ? { ...c.eff.sector } : undefined } }))
    };
  }

  /* 10 Dynamic OPD Approval Templates (6 aman + 4 rawan) */
  const DYNAMIC_APPROVAL_TEMPLATES = [
    {
      tplId: "dapp_sekolah", risk: "aman", sender: "Dinas Pendidikan & Kebudayaan",
      title: (d, k) => `Rehab Ruang Kelas & Pojok Baca di ${locName(d)}`,
      summary: (d, k) => `Usulan perbaikan plafon, pengecatan, dan buku bacaan untuk SD negeri di ${locName(d)}, Kec. ${k}.`,
      advice: "Mendukung layanan dasar pendidikan merata.",
      effects: {
        setujui: { kepuasan: 5, kepercayaan: 4, integritas: 2, kas: -1.1, msg: "Perbaikan sekolah disetujui dan langsung dikerjakan." },
        catatan: { kepuasan: 5, kepercayaan: 5, integritas: 3, kas: -1.0, msg: "Disahkan dengan catatan pengawasan mutu bahan oleh Inspektorat." },
        kembalikan: { kepuasan: -4, kepercayaan: -3, integritas: 0, kas: 0, msg: "Perbaikan ruang kelas tertunda." }
      }
    },
    {
      tplId: "dapp_obat", risk: "aman", sender: "Dinas Kesehatan",
      title: (d, k) => `Pengadaan Obat Esensial Puskesmas ${k}`,
      summary: (d, k) => `Penambahan stok obat dasar, vaksin rutin, dan reagen pemeriksaan untuk melayani warga sekitar ${locName(d)}.`,
      advice: "Prioritas layanan kesehatan warga.",
      effects: {
        setujui: { kepuasan: 5, kepercayaan: 5, integritas: 2, kas: -1.2, msg: "Stok obat Puskesmas aman untuk beberapa bulan ke depan." },
        catatan: { kepuasan: 5, kepercayaan: 6, integritas: 3, kas: -1.1, msg: "Disetujui lewat e-Katalog agar harga transparan." },
        kembalikan: { kepuasan: -5, kepercayaan: -4, integritas: -1, kas: 0, msg: "Pasien mengeluhkan keterbatasan stok obat." }
      }
    },
    {
      tplId: "dapp_jalan_desa", risk: "aman", sender: "Dinas PUPR",
      title: (d, k) => `Peningkatan Jalan Penghubung ${locName(d)}`,
      summary: (d, k) => `Pemeliharaan berkala dan penambalan ruas jalan kabupaten menuju ${locName(d)}, Kec. ${k}.`,
      advice: "Memperlancar distribusi hasil kebun & mobilitas warga.",
      effects: {
        setujui: { kepuasan: 6, kepercayaan: 4, integritas: 1, kas: -1.4, msg: "Pemeliharaan jalan dimulai pekan depan." },
        catatan: { kepuasan: 5, kepercayaan: 6, integritas: 3, kas: -1.3, msg: "Disahkan dengan wajib uji ketebalan aspal." },
        kembalikan: { kepuasan: -4, kepercayaan: -3, integritas: 0, kas: 0, msg: "Perbaikan jalan ditunda; warga kecewa." }
      }
    },
    {
      tplId: "dapp_bibit", risk: "aman", sender: "Dinas Pertanian",
      title: (d, k) => `Bantuan Bibit Unggul & Sarana Tani ${k}`,
      summary: (d, k) => `Distribusi bibit jagung/kelapa unggul untuk kelompok tani aktif di ${locName(d)}, Kec. ${k}.`,
      advice: "Mendorong produktivitas pertanian rakyat.",
      effects: {
        setujui: { kepuasan: 5, kepercayaan: 4, integritas: 2, kas: -1.0, pad: 0.7, msg: "Bibit disalurkan ke kelompok tani sesuai musim tanam." },
        catatan: { kepuasan: 5, kepercayaan: 5, integritas: 3, kas: -0.9, pad: 0.8, msg: "Disetujui dengan pendampingan penyuluh lapangan." },
        kembalikan: { kepuasan: -4, kepercayaan: -3, integritas: 0, kas: 0, msg: "Kelompok tani menunda jadwal tanam." }
      }
    },
    {
      tplId: "dapp_nelayan", risk: "aman", sender: "Dinas Perikanan",
      title: (d, k) => `Paket Alat Tangkap Ramah Lingkungan ${locName(d)}`,
      summary: (d, k) => `Bantuan jaring ramah ekosistem & lampu navigasi perahu bagi nelayan kecil di Kec. ${k}.`,
      advice: "Mendukung kelestarian laut & ekonomi pesisir.",
      effects: {
        setujui: { kepuasan: 5, kepercayaan: 4, integritas: 2, kas: -1.1, pad: 0.6, msg: "Nelayan menerima alat tangkap ramah lingkungan." },
        catatan: { kepuasan: 5, kepercayaan: 5, integritas: 3, kas: -1.0, pad: 0.7, msg: "Disahkan dengan verifikasi kartu nelayan aktif." },
        kembalikan: { kepuasan: -4, kepercayaan: -3, integritas: 0, kas: 0, msg: "Bantuan nelayan tertunda." }
      }
    },
    {
      tplId: "dapp_digital_kec", risk: "aman", sender: "Diskominfo & Setda",
      title: (d, k) => `Digitalisasi Arsip & Layanan Kec. ${k}`,
      summary: (d, k) => `Integrasi loket surat online di kantor kecamatan & titik WiFi pelayanan warga dekat ${locName(d)}.`,
      advice: "Mempercepat birokrasi dan menekan biaya transport warga.",
      effects: {
        setujui: { kepuasan: 4, kepercayaan: 5, integritas: 3, kas: -0.7, msg: "Layanan surat kecamatan kini lebih cepat dan rapi." },
        catatan: { kepuasan: 4, kepercayaan: 6, integritas: 4, kas: -0.6, msg: "Disetujui dengan standar keamanan data daerah." },
        kembalikan: { kepuasan: -2, kepercayaan: -2, integritas: 0, kas: 0, msg: "Digitalisasi kecamatan tertunda." }
      }
    },
    {
      tplId: "dapp_stuban", risk: "rawan", sender: "Tim Kegiatan Setda",
      title: (d, k) => `Usulan Studi Banding Luar Provinsi Rombongan Besar`,
      summary: (d, k) => `Proposal perjalanan dinas 18 orang ke luar pulau selama 5 hari dengan agenda umum tanpa target luaran terukur.`,
      advice: "Peringatan: boros anggaran di tengah kebutuhan infrastruktur dasar.",
      effects: {
        setujui: { kepuasan: -7, kepercayaan: -9, integritas: -10, kas: -2.2, msg: "Publik mengkritik studi banding besar di tengah jalan desa rusak!" },
        catatan: { kepuasan: -1, kepercayaan: 2, integritas: 1, kas: -0.5, msg: "Dibatasi maksimal 3 perwakilan teknis dengan laporan tertulis." },
        kembalikan: { kepuasan: 5, kepercayaan: 7, integritas: 7, kas: 0, msg: "Penghematan tegas! Warga memuji prioritas anggaran yang waras." }
      }
    },
    {
      tplId: "dapp_mebeler", risk: "rawan", sender: "Bagian Pengadaan",
      title: (d, k) => `Pengadaan Mebeler Kantor di Atas Harga Satuan`,
      summary: (d, k) => `Rencana belanja meja dan kursi rapat baru tanpa perbandingan e-Katalog, nilai pengajuan 35% lebih tinggi dari harga pasar.`,
      advice: "Peringatan keras: rawan temuan BPK & pemborosan APBD.",
      effects: {
        setujui: { kepuasan: -6, kepercayaan: -10, integritas: -13, kas: -1.8, msg: "Risiko temuan audit BPK! Harga pengadaan terlalu tinggi." },
        catatan: { kepuasan: 2, kepercayaan: 4, integritas: 4, kas: -0.6, msg: "Diperintahkan revisi ulang melalui e-Katalog resmi." },
        kembalikan: { kepuasan: 5, kepercayaan: 8, integritas: 8, kas: 0, msg: "Berkas ditolak tegas! Keuangan daerah aman dari mark-up." }
      }
    },
    {
      tplId: "dapp_lahan_pesisir", risk: "rawan", sender: "Proposal Pihak Ketiga",
      title: (d, k) => `Rekomendasi Alih Fungsi Sempadan Pantai ${locName(d)}`,
      summary: (d, k) => `Permohonan pemanfaatan garis pantai di Kec. ${k} tanpa dokumen kajian lingkungan DLH dan izin tata ruang lengkap.`,
      advice: "Peringatan: memperparah abrasi dan melanggar aturan sempadan pantai.",
      effects: {
        setujui: { kepuasan: -8, kepercayaan: -10, integritas: -12, kas: 1.0, msg: "Aktivis lingkungan & nelayan memprotes keras alih fungsi pantai!" },
        catatan: { kepuasan: 2, kepercayaan: 3, integritas: 3, kas: 0, msg: "Ditunda hingga kajian RTRW & AMDAL DLH lengkap." },
        kembalikan: { kepuasan: 5, kepercayaan: 8, integritas: 8, kas: 0, msg: "Ditolak tegas demi menjaga kelestarian pesisir Bolmut!" }
      }
    },
    {
      tplId: "dapp_honor_ganda", risk: "rawan", sender: "Proposal Panitia Acara",
      title: (d, k) => `Pengajuan Honorarium Panitia Ganda Acara ${k}`,
      summary: (d, k) => `Daftar usulan honor panitia memuat nama pejabat yang sama di 3 sub-kegiatan sekaligus melebihi standar biaya.`,
      advice: "Peringatan: melanggar standar satuan harga & prinsip akuntabilitas.",
      effects: {
        setujui: { kepuasan: -5, kepercayaan: -8, integritas: -11, kas: -0.9, msg: "Rawan temuan Inspektorat & BPK akibat honor ganda." },
        catatan: { kepuasan: 2, kepercayaan: 5, integritas: 5, kas: -0.3, msg: "Dicoret duplikasi nama; hanya dibayar sesuai aturan." },
        kembalikan: { kepuasan: 4, kepercayaan: 7, integritas: 7, kas: 0, msg: "Disiplin anggaran terjaga! Semua OPD diminta patuh aturan." }
      }
    }
  ];

  function generateDynamicApproval(seq, recentTplIds) {
    const D = BolmutSim.Data;
    const blocked = new Set(recentTplIds || []);
    let pool = DYNAMIC_APPROVAL_TEMPLATES.filter((t) => !blocked.has(t.tplId));
    if (!pool.length) pool = DYNAMIC_APPROVAL_TEMPLATES;
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    const k = D.KECAMATAN[Math.floor(Math.random() * D.KECAMATAN.length)];
    const desa = D.randomDesa(k.id, tpl.risk === "rawan" && tpl.tplId === "dapp_lahan_pesisir" ? "coastal" : null);
    return {
      id: `dyn_app_${seq}`,
      tplId: tpl.tplId,
      isDynamic: true,
      title: tpl.title(desa, k.name),
      sender: tpl.sender,
      summary: tpl.summary(desa, k.name),
      risk: tpl.risk,
      advice: tpl.advice,
      effects: {
        setujui: { ...tpl.effects.setujui },
        catatan: { ...tpl.effects.catatan },
        kembalikan: { ...tpl.effects.kembalikan }
      }
    };
  }

  /* 10 Dynamic Invitation Templates */
  const DYNAMIC_INVITATION_TEMPLATES = [
    { tplId: "dinv_dialog", urgency: "Tinggi", tag: null, title: (d, k) => `Dialog Terbuka & Serap Aspirasi Warga ${locName(d)}`, hadir: (k) => ({ kepuasan: 5, kepercayaan: 5, stres: 5, supportKec: { id: k.id, val: 6 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 4, supportKec: { id: k.id, val: 3 } }) },
    { tplId: "dinv_pasar", urgency: "Sedang", tag: null, title: (d, k) => `Tinjau & Peresmian Sarana Pasar Rakyat ${k}`, hadir: (k) => ({ kepuasan: 5, kepercayaan: 4, stres: 4, pad: 0.5, supportKec: { id: k.id, val: 6 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 4, supportKec: { id: k.id, val: 3 } }) },
    { tplId: "dinv_nelayan", urgency: "Sedang", tag: "coastal", title: (d, k) => `Temu Nelayan & Doa Keselamatan Melaut ${locName(d)}`, hadir: (k) => ({ kepuasan: 5, kepercayaan: 4, stres: 4, supportKec: { id: k.id, val: 7 }, sector: { perikanan: 3 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 4, supportKec: { id: k.id, val: 3 } }) },
    { tplId: "dinv_tani", urgency: "Sedang", tag: "agri", title: (d, k) => `Sarasehan Kelompok Tani & Perkebunan ${locName(d)}`, hadir: (k) => ({ kepuasan: 5, kepercayaan: 4, stres: 4, supportKec: { id: k.id, val: 7 }, sector: { pertanian: 3 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 4, supportKec: { id: k.id, val: 3 } }) },
    { tplId: "dinv_bpbd", urgency: "Tinggi", tag: null, title: (d, k) => `Apel Kesiapsiagaan Bencana Kecamatan ${k}`, hadir: (k) => ({ kepuasan: 4, kepercayaan: 5, stres: 5, supportKec: { id: k.id, val: 5 }, sector: { lingkungan: 3, ketertiban: 3 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 5, sector: { ketertiban: 2 } }) },
    { tplId: "dinv_pemuda", urgency: "Rendah", tag: null, title: (d, k) => `Pelepasan Kontingen Pelajar & Pemuda ${k}`, hadir: (k) => ({ kepuasan: 4, kepercayaan: 4, stres: 3, supportKec: { id: k.id, val: 5 }, sector: { pendidikan: 2 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 1, cohesion: 4 }) },
    { tplId: "dinv_posyandu", urgency: "Sedang", tag: null, title: (d, k) => `Kunjungan Layanan Posyandu & Kesehatan ${locName(d)}`, hadir: (k) => ({ kepuasan: 5, kepercayaan: 5, stres: 4, supportKec: { id: k.id, val: 6 }, sector: { kesehatan: 4 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 4, sector: { kesehatan: 2 } }) },
    { tplId: "dinv_rakor", urgency: "Tinggi", tag: null, title: (d, k) => `Rakor Evaluasi Penyerapan Anggaran OPD (${k})`, hadir: (k) => ({ kepuasan: 2, kepercayaan: 5, stres: 6, dprdAll: 4, sector: { birokrasi: 3 } }), wakil: (k) => ({ kepuasan: 1, kepercayaan: 2, cohesion: 5, dprdAll: 2 }) },
    { tplId: "dinv_wisata", urgency: "Rendah", tag: "coastal", title: (d, k) => `Pembukaan Bazar UMKM & Wisata Pesisir ${locName(d)}`, hadir: (k) => ({ kepuasan: 5, kepercayaan: 4, stres: 3, pad: 0.6, supportKec: { id: k.id, val: 6 }, sector: { pariwisata: 3, ekonomi: 2 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 4 }) },
    { tplId: "dinv_adat", urgency: "Sedang", tag: null, title: (d, k) => `Silaturahmi Tokoh Masyarakat & Kerukunan ${k}`, hadir: (k) => ({ kepuasan: 5, kepercayaan: 5, stres: 3, supportKec: { id: k.id, val: 6 }, sector: { ketertiban: 2 } }), wakil: (k) => ({ kepuasan: 2, kepercayaan: 2, cohesion: 4 }) }
  ];

  function generateDynamicInvitation(seq, kecId, recentTplIds) {
    const D = BolmutSim.Data;
    const blocked = new Set(recentTplIds || []);
    let pool = DYNAMIC_INVITATION_TEMPLATES.filter((t) => !blocked.has(t.tplId));
    if (!pool.length) pool = DYNAMIC_INVITATION_TEMPLATES;
    const tpl = pool[Math.floor(Math.random() * pool.length)];
    const k = D.getKecamatan(kecId);
    const desa = D.randomDesa(k.id, tpl.tag);
    return {
      id: `dyn_inv_${seq}`,
      tplId: tpl.tplId,
      isDynamic: true,
      title: tpl.title(desa, k.name),
      loc: `${desa}, Kec. ${k.name}`,
      urgency: tpl.urgency,
      hadir: tpl.hadir(k),
      wakil: tpl.wakil(k)
    };
  }

  /* Reactive Dynamic Warganet Generator */
  const WG_HANDLES = ["@suara_pesisir", "@kabar_boroko", "@anak_muda_bolmut", "@pedagang_pasar", "@petani_maju", "@nelayan_utara", "@ibu_cerdas", "@alumni_rantau", "@pemuda_desa", "@pantau_layanan", "@kopi_sore", "@warga_peduli"];

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function generateReactiveWarganet(state) {
    const D = BolmutSim.Data;
    const out = [];
    const usedHandles = new Set();
    const takeHandle = (fallback) => {
      const avail = WG_HANDLES.filter((h) => !usedHandles.has(h));
      const h = avail.length ? pickOne(avail) : fallback;
      usedHandles.add(h);
      return h;
    };

    // Slot 1: Crisis > Seasonal Event > Active Issue
    if (state.activeCrisis) {
      const c = state.activeCrisis;
      const texts = [
        `Ramai sekali pembahasan "${c.title}" hari ini. Semoga Pemkab Bolmut segera mengambil keputusan paling bijak!`,
        `Situasi "${c.title}" mulai terasa dampaknya di warga. Kami tunggu tindakan nyata dan transparan dari Pak/Bu Bupati.`,
        `Bagaimana langkah cepat pemerintah menghadapi "${c.title}"? Warga siap mendukung kalau solusinya jelas.`
      ];
      out.push({
        id: `wg_crs_${state.week}_${Math.floor(Math.random() * 999)}`,
        isReactive: true,
        author: takeHandle("@info_bolmut"),
        loc: "Boroko",
        text: pickOne(texts),
        replied: false,
        replyText: ""
      });
    } else if (state.activeEvent) {
      const ev = state.activeEvent;
      const texts = [
        `Semarak sekali bulan ini menyambut "${ev.title}"! Semoga UMKM dan warga lokal ikut kebagian berkahnya.`,
        `Agenda "${ev.title}" dinanti banyak keluarga di 6 kecamatan. Ditunggu kabar pelaksanaannya dari Kantor Bupati!`,
        `Momen "${ev.title}" pas sekali untuk mempererat persaudaraan Mototompiaan di Bolmut.`
      ];
      out.push({
        id: `wg_evt_${state.week}_${Math.floor(Math.random() * 999)}`,
        isReactive: true,
        author: takeHandle("@komunitas_boroko"),
        loc: "Boroko",
        text: pickOne(texts),
        replied: false,
        replyText: ""
      });
    } else if (state.activeIssues && state.activeIssues.length) {
      const iss = pickOne(state.activeIssues);
      const k = D.getKecamatan(iss.kecamatanId);
      const texts = [
        `Pekan ini di ${locName(iss.desa)} (${k.name}) lagi ramai soal "${iss.title}". Mohon perhatian OPD terkait ya.`,
        `Izin lapor Pak/Bu Bupati, kondisi "${iss.title}" di ${iss.desa} sudah mulai dikeluhkan warga sekitar.`,
        `Semoga "${iss.title}" di Kec. ${k.name} masuk prioritas penanganan minggu ini biar aktivitas kembali lancar.`,
        `Banyak warga ${iss.desa} bertanya kapan "${iss.title}" ditindaklanjuti. Ditunggu solusinya!`
      ];
      out.push({
        id: `wg_iss_${state.week}_${Math.floor(Math.random() * 999)}`,
        isReactive: true,
        author: takeHandle(`@warga_${k.id.replace(/_/g, "")}`),
        loc: `${iss.desa}, ${k.name}`,
        text: pickOne(texts),
        replied: false,
        replyText: ""
      });
    }

    // Slot 2: Governance condition reaction (PAD / Kepuasan / WTP / Lowest Kecamatan)
    const condPool = [];
    if (state.padAmbition === "ambisius") {
      condPool.push({
        loc: "Pasar Boroko",
        text: "Penagihan retribusi belakangan terasa lebih ketat karena target PAD naik. Tolong dibarengi fasilitas pasar yang makin nyaman ya."
      });
    }
    if (state.stats && state.stats.wtpCount > 0) {
      condPool.push({
        loc: "Boroko",
        text: `Bangga Bolmut sudah ${state.stats.wtpCount}× meraih Opini WTP! Semoga transparansi anggaran terus dipertahankan.`
      });
    }
    if (state.kepuasan >= 72) {
      condPool.push({
        loc: "Kaidipang",
        text: "Kinerja layanan daerah terasa membaik bulan-bulan ini. Pertahankan ritme blusukan ke desa-desa ya!"
      });
    } else if (state.kepuasan < 48) {
      condPool.push({
        loc: "Bolangitang",
        text: "Jujur banyak warga masih kurang puas dengan kecepatan layanan. Semoga pekan depan ada terobosan nyata."
      });
    }
    const lowKec = (state.kecamatan || []).slice().sort((a, b) => a.support - b.support)[0];
    if (lowKec) {
      const kTexts = [
        `Kapan nih rombongan Bupati sempat mampir dan ngobrol santai lagi di Kec. ${lowKec.name}? Banyak aspirasi menunggu.`,
        `Warga di ${lowKec.name} berharap porsi pembangunan tahun ini lebih merata sampai ke dusun-dusun kami.`,
        `Suara dari timur/barat: semoga jalan dan fasilitas umum di ${lowKec.name} ikut tersentuh program prioritas.`
      ];
      condPool.push({ loc: lowKec.name, text: pickOne(kTexts) });
    }
    if (state.activeIssues && state.activeIssues.length > 1) {
      const iss2 = state.activeIssues[state.activeIssues.length - 1];
      const k2 = D.getKecamatan(iss2.kecamatanId);
      condPool.push({
        loc: k2.name,
        text: `Di grup desa lagi viral bahasan "${iss2.title}" (${iss2.desa}). Kalau bisa ditinjau lapangan langsung makin mantap!`
      });
    }

    const prevTexts = new Set((state.warganet || []).map((w) => w.text));
    const filteredCond = condPool.filter((c) => !prevTexts.has(c.text));
    const pickedCond = pickOne(filteredCond.length ? filteredCond : condPool);
    out.push({
      id: `wg_cnd_${state.week}_${Math.floor(Math.random() * 999)}`,
      isReactive: true,
      author: takeHandle("@pantau_bolmut"),
      loc: pickedCond.loc,
      text: pickedCond.text,
      replied: false,
      replyText: ""
    });

    return out;
  }

  /* 6 Seasonal / Calendar Events tied to Bolmut's year */
  const SEASONAL_EVENTS = [
    {
      id: "evt_hut_ri",
      monthIdx: 7, // Agustus
      icon: "🇮🇩",
      badge: "Event Nasional · Agustus",
      title: "Peringatan HUT RI & Pawai Budaya Boroko",
      summary: "Bulan Agustus tiba! Masyarakat 6 kecamatan antusias menyambut upacara kemerdekaan, lomba perahu hias, dan bazar kuliner khas Bolmut.",
      choices: [
        { label: "Gelar Pawai Budaya & Bazar UMKM Rakyat", desc: "Menyemarakkan kemerdekaan sekaligus menggerakkan pedagang lokal.", days: 1, cost: 1.6, eff: { kepuasan: 8, kepercayaan: 5, stres: 3, pad: 1.4, allKec: 4, sector: { pariwisata: 5, ekonomi: 4 } } },
        { label: "Upacara khidmat & lomba desa hemat anggaran", desc: "Tetap meriah dengan penggunaan kas yang efisien.", days: 1, cost: 0.6, eff: { kepuasan: 4, kepercayaan: 4, stres: 2, allKec: 2, sector: { ketertiban: 3 } } },
        { label: "Fokus upacara resmi saja di halaman Kantor Bupati", desc: "Paling hemat, namun partisipasi masyarakat terbatas.", days: 0, cost: 0.2, eff: { kepuasan: -1, kepercayaan: 1, stres: 1 } }
      ]
    },
    {
      id: "evt_panen_sangkub",
      monthIdx: 9, // Oktober
      icon: "🌾",
      badge: "Event Musiman · Oktober",
      title: "Panen Raya Lumbung Padi Sangkub",
      summary: "Hamparan sawah Sangkub memasuki puncak panen! Ini momentum emas menjaga stok pangan daerah dan harga gabah petani.",
      choices: [
        { label: "Serap gabah lewat BUMD Pangan & stok ASN", desc: "Harga petani terjaga dan kemandirian pangan Bolmut menguat.", days: 1, cost: 2.0, eff: { kepuasan: 8, kepercayaan: 6, stres: 3, pad: 1.8, kecId: "sangkub", kecVal: 10, sector: { pertanian: 8, ekonomi: 5 } } },
        { label: "Gelar Pasar Tani & promosi beras lokal", desc: "Menarik pembeli dari Gorontalo dan Manado.", days: 1, cost: 0.9, eff: { kepuasan: 5, kepercayaan: 4, stres: 2, pad: 1.0, kecId: "sangkub", kecVal: 6, sector: { pertanian: 4, ekonomi: 3 } } },
        { label: "Lepas sepenuhnya ke mekanisme tengkulak pasar", desc: "Tanpa biaya, tapi harga gabah rentan jatuh.", days: 0, cost: 0, eff: { kepuasan: -4, kepercayaan: -4, stres: 1, kecId: "sangkub", kecVal: -6, sector: { pertanian: -3 } } }
      ]
    },
    {
      id: "evt_angin_barat",
      monthIdx: 11, // Desember
      icon: "🌊",
      badge: "Peringatan Cuaca · Desember",
      title: "Musim Angin Barat & Gelombang Tinggi",
      summary: "BMKG memprediksi gelombang tinggi di Laut Sulawesi. Nelayan di Pinogaluman, Kaidipang, hingga Bintauna diimbau waspada.",
      choices: [
        { label: "Aktifkan posko pesisir & bantuan pangan nelayan", desc: "Melindungi keselamatan warga pesisir selama cuaca ekstrem.", days: 1, cost: 2.2, special: "musim_barat", eff: { kepuasan: 9, kepercayaan: 8, stres: 5, allKec: 4, sector: { lingkungan: 7, perikanan: 4, ketertiban: 4 } } },
        { label: "Siagakan tim BPBD & sistem peringatan dini", desc: "Mitigasi cepat dengan biaya lebih terkendali.", days: 1, cost: 0.9, special: "musim_barat", eff: { kepuasan: 4, kepercayaan: 5, stres: 3, sector: { lingkungan: 4, ketertiban: 3 } } },
        { label: "Cukup terbitkan imbauan tertulis", desc: "Risiko keluhan besar jika terjadi kerusakan pesisir.", days: 0, cost: 0, eff: { kepuasan: -5, kepercayaan: -6, stres: 2, sector: { lingkungan: -4 } } }
      ]
    },
    {
      id: "evt_audit_bpk",
      monthIdx: 2, // Maret
      icon: "📋",
      badge: "Audit Keuangan · Maret",
      title: "Pemeriksaan BPK RI — Penilaian Opini WTP",
      summary: "Tim pemeriksa BPK RI tiba di Boroko. Untuk meraih Opini WTP, dibutuhkan integritas tinggi (≥72%), tata kelola birokrasi baik (≥62%), dan kepatuhan LHKPN.",
      specialType: "audit_bpk",
      choices: [
        { label: "Buka penuh data & kawal bersama Inspektorat", desc: "Peluang terbesar meraih Opini WTP jika syarat terpenuhi.", days: 1, cost: 0.6, special: "audit_open", eff: { stres: 6, sector: { birokrasi: 5 } } },
        { label: "Sajikan laporan standar lewat BKAD", desc: "Cukup rapi, namun nilai tambah transparansi sedang.", days: 1, cost: 0.2, special: "audit_std", eff: { stres: 4, kepuasan: 1, kepercayaan: 2, sector: { birokrasi: 2 } } },
        { label: "Tunda kelengkapan dokumen beberapa OPD", desc: "Memperbesar risiko catatan buruk & opini turun.", days: 0, cost: 0, special: "audit_delay", eff: { kepuasan: -6, kepercayaan: -8, integritas: -6, sector: { birokrasi: -5 } } }
      ]
    },
    {
      id: "evt_hut_bolmut",
      monthIdx: 4, // Mei
      icon: "🎉",
      badge: "Hari Jadi Daerah · 23 Mei",
      title: "HUT Kabupaten Bolmut & Festival Batu Pinagut",
      summary: "Masyarakat Bolmut merayakan hari jadi kabupaten! Saatnya mengangkat semangat Mototompiaan, Mototabian, bo Mototanoban.",
      choices: [
        { label: "Festival Batu Pinagut & Promosi Wisata Sulut", desc: "Meriah, mengundang wisatawan, dan mendorong PAD daerah.", days: 1, cost: 2.0, special: "hut_bolmut", eff: { kepuasan: 10, kepercayaan: 6, stres: 3, pad: 2.5, allKec: 5, sector: { pariwisata: 8, ekonomi: 6 } } },
        { label: "Syukuran Adat Mototompiaan & Bakti Sosial", desc: "Hangat, inklusif, dan menyentuh warga kurang mampu.", days: 1, cost: 1.0, special: "hut_bolmut", eff: { kepuasan: 7, kepercayaan: 8, stres: 2, allKec: 4, sector: { birokrasi: 4, kesehatan: 3 } } },
        { label: "Peringatan sederhana internal kantor", desc: "Hemat anggaran, tapi gaung kebanggaan daerah kurang terasa.", days: 0, cost: 0.2, eff: { kepuasan: 0, kepercayaan: 1, stres: 1 } }
      ]
    },
    {
      id: "evt_evaluasi_tahun",
      monthIdx: 6, // Juli (tahun ke-2 dst.)
      minWeek: 48,
      icon: "📊",
      badge: "Evaluasi Tahunan · Laporan Kinerja",
      title: "Evaluasi Tahunan Masa Jabatan Bupati",
      summary: "Genap satu tahun masa bakti! Tokoh masyarakat, DPRD, dan warga menilai capaian pembangunan seluruh 10 sektor Kabupaten Bolmut.",
      specialType: "evaluasi_tahun",
      choices: [
        { label: "Sampaikan Laporan Kinerja Terbuka di Paripurna", desc: "Rangkum capaian & janji perbaikan tahun mendatang.", days: 1, cost: 0.4, special: "eval_report", eff: { stres: 4, dprdAll: 5 } },
        { label: "Dialog terbuka bersama warga di 6 kecamatan", desc: "Mendengar kritik langsung untuk rencana tahun baru.", days: 1, cost: 0.8, special: "eval_dialog", eff: { stres: 5, allKec: 4 } }
      ]
    }
  ];

  /* 10 Levels of Poin Pengabdian */
  const LEVELS = [
    { level: 1, min: 0, title: "Pemimpin Baru Boroko" },
    { level: 2, min: 80, title: "Kepala Daerah Adaptif" },
    { level: 3, min: 180, title: "Pengayom Pesisir" },
    { level: 4, min: 300, title: "Penggerak Birokrasi" },
    { level: 5, min: 450, title: "Pembangun Daerah" },
    { level: 6, min: 620, title: "Guardian Transparansi" },
    { level: 7, min: 820, title: "Pemimpin Merata" },
    { level: 8, min: 1050, title: "Tokoh Teladan Sulut" },
    { level: 9, min: 1320, title: "Bupati Visioner" },
    { level: 10, min: 1650, title: "Legenda Mototompiaan" }
  ];

  function getLevel(points) {
    let cur = LEVELS[0];
    for (let i = 0; i < LEVELS.length; i++) {
      if (points >= LEVELS[i].min) cur = LEVELS[i];
    }
    const next = LEVELS.find((l) => l.level === cur.level + 1) || null;
    return { current: cur, next: next };
  }

  return {
    ISSUES: ISSUES,
    CRISES: CRISES,
    GRATIFICATION_OFFERS: GRATIFICATION_OFFERS,
    DYNAMIC_TEMPLATES: DYNAMIC_TEMPLATES,
    DYNAMIC_APPROVAL_TEMPLATES: DYNAMIC_APPROVAL_TEMPLATES,
    DYNAMIC_INVITATION_TEMPLATES: DYNAMIC_INVITATION_TEMPLATES,
    generateDynamicIssue: generateDynamicIssue,
    generateDynamicApproval: generateDynamicApproval,
    generateDynamicInvitation: generateDynamicInvitation,
    generateReactiveWarganet: generateReactiveWarganet,
    SEASONAL_EVENTS: SEASONAL_EVENTS,
    APPROVALS: APPROVALS,
    INVITATIONS: INVITATIONS,
    ACTIVITIES: ACTIVITIES,
    WARGANET: WARGANET,
    WEEKLY_MISSIONS: WEEKLY_MISSIONS,
    BADGES: BADGES,
    LEVELS: LEVELS,
    getLevel: getLevel
  };
})();
