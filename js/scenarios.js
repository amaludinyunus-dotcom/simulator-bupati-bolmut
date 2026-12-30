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
      mapOffset: { dx: 6, dy: -12 },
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
    { id: "bdg_lhkpn", icon: "📋", name: "Taat LHKPN", desc: "Melaporkan LHKPN tepat waktu di tab Dompet." }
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
