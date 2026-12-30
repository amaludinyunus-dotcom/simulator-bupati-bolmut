/* =====================================================================
   Simulator Pemkab Bolaang Mongondow Utara
   Master Regional Data (6 Kecamatan, 106 Desa, 1 Kelurahan, 25 OPD,
   DPRD 20 Kursi, Landmarks, BUMD, Sektor)
   ===================================================================== */
window.BolmutSim = window.BolmutSim || {};

BolmutSim.Data = (function () {
  const MONTHS = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];

  /* 6 Kecamatan ordered West -> East along Laut Sulawesi (viewBox 960x540) */
  const KECAMATAN = [
    {
      id: "pinogaluman",
      name: "Pinogaluman",
      capital: "Dalapuli",
      desaCount: 22,
      kelCount: 0,
      sampleDesa: ["Dalapuli", "Dalapuli Barat", "Dalapuli Timur", "Buko", "Buko Selatan", "Buko Utara", "Tuntulow", "Tombulang", "Tanjung Sidupa", "Kayuogu", "Padango", "Busato"],
      desas: [
        { name: "Batu Batayo", tag: "inland" }, { name: "Batu Tajam", tag: "inland" },
        { name: "Buko", tag: "inland" }, { name: "Buko Selatan", tag: "agri" },
        { name: "Buko Utara", tag: "coastal" }, { name: "Busato", tag: "agri" },
        { name: "Dalapuli", tag: "coastal" }, { name: "Dalapuli Barat", tag: "coastal" },
        { name: "Dalapuli Timur", tag: "coastal" }, { name: "Dengi", tag: "agri" },
        { name: "Duini", tag: "coastal" }, { name: "Kayuogu", tag: "agri" },
        { name: "Komus I", tag: "coastal" }, { name: "Padango", tag: "inland" },
        { name: "Tambulang Pantai", tag: "coastal" }, { name: "Tambulang Timur", tag: "agri" },
        { name: "Tanjung Sidupa", tag: "coastal" }, { name: "Tombulang", tag: "agri" },
        { name: "Tuntulow", tag: "coastal" }, { name: "Tuntulow Utara", tag: "coastal" },
        { name: "Tuntung", tag: "agri" }, { name: "Tuntung Timur", tag: "agri" }
      ],
      priority: "Abrasi pesisir & akses jembatan penghubung desa",
      character: "Pesisir barat berbatasan langsung dengan Provinsi Gorontalo; kaya hasil laut & kelapa.",
      baseColor: "#d9e7c3",
      polygon: "38,266 78,242 126,225 162,212 192,222 196,292 184,368 172,428 118,442 62,420 34,344",
      labelPos: { x: 118, y: 318 },
      capitalPos: { x: 132, y: 268 },
      initialSupport: 60
    },
    {
      id: "kaidipang",
      name: "Kaidipang",
      capital: "Boroko",
      isCountyCapital: true,
      desaCount: 15,
      kelCount: 0,
      sampleDesa: ["Boroko", "Boroko Timur", "Boroko Utara", "Kuala", "Kuala Utara", "Inomunga", "Inomunga Utara", "Bigo", "Bigo Selatan", "Pontak", "Komus II", "Soligir"],
      desas: [
        { name: "Bigo", tag: "agri" }, { name: "Bigo Selatan", tag: "agri" },
        { name: "Boroko", tag: "coastal" }, { name: "Boroko Timur", tag: "coastal" },
        { name: "Boroko Utara", tag: "coastal" }, { name: "Gihang", tag: "agri" },
        { name: "Inomunga", tag: "inland" }, { name: "Inomunga Utara", tag: "inland" },
        { name: "Komus II", tag: "agri" }, { name: "Komus Dua Timur", tag: "agri" },
        { name: "Kuala", tag: "coastal" }, { name: "Kuala Utara", tag: "coastal" },
        { name: "Pontak", tag: "inland" }, { name: "Soligir", tag: "inland" },
        { name: "Solo", tag: "inland" }
      ],
      priority: "Penataan Ibu Kota Boroko, layanan RSUD & air bersih",
      character: "Pusat pemerintahan Kabupaten Bolmut (Boroko), simpul perdagangan & wisata Batu Pinagut.",
      baseColor: "#cce2bc",
      polygon: "192,222 232,202 276,184 316,178 336,196 340,282 332,368 320,446 250,456 172,428 184,368 196,292",
      labelPos: { x: 262, y: 320 },
      capitalPos: { x: 274, y: 232 },
      initialSupport: 66
    },
    {
      id: "bolangitang_barat",
      name: "Bolangitang Barat",
      capital: "Bolangitang",
      desaCount: 18,
      kelCount: 0,
      sampleDesa: ["Bolangitang", "Bolangitang I", "Bolangitang II", "Jambusarang", "Talaga", "Iyok", "Paku", "Ollot", "Keimanga", "Sonuo", "Tote", "Tanjung Buaya"],
      desas: [
        { name: "Bolangitang", tag: "inland" }, { name: "Bolangitang I", tag: "inland" },
        { name: "Bolangitang II", tag: "inland" }, { name: "Iyok", tag: "agri" },
        { name: "Jambusarang", tag: "coastal" }, { name: "Keimanga", tag: "inland" },
        { name: "Langi", tag: "agri" }, { name: "Ollot", tag: "agri" },
        { name: "Ollot I", tag: "agri" }, { name: "Ollot II", tag: "agri" },
        { name: "Paku", tag: "coastal" }, { name: "Paku Selatan", tag: "inland" },
        { name: "Sonuo", tag: "agri" }, { name: "Talaga", tag: "inland" },
        { name: "Talaga Tomoagu", tag: "inland" }, { name: "Tanjung Buaya", tag: "coastal" },
        { name: "Tote", tag: "coastal" }, { name: "Wakat", tag: "agri" }
      ],
      priority: "Infrastruktur pasar tradisional & wisata pantai",
      character: "Sentra ekonomi tengah Bolmut dengan pesona Pantai Tanjung Buaya & perikanan tangkap.",
      baseColor: "#dbe9c7",
      polygon: "336,196 378,176 426,162 474,174 484,258 478,358 466,458 394,462 320,446 332,368 340,282",
      labelPos: { x: 406, y: 318 },
      capitalPos: { x: 416, y: 222 },
      initialSupport: 62
    },
    {
      id: "bolangitang_timur",
      name: "Bolangitang Timur",
      capital: "Bohabak I",
      desaCount: 20,
      kelCount: 0,
      sampleDesa: ["Bohabak I", "Bohabak II", "Bohabak III", "Bohabak IV", "Binjeita", "Binjeita I", "Binuanga", "Saleo", "Nagara", "Biontong", "Mokoditek", "Nunuka"],
      desas: [
        { name: "Binjeita", tag: "coastal" }, { name: "Binjeita I", tag: "coastal" },
        { name: "Binjeita II", tag: "coastal" }, { name: "Binuanga", tag: "coastal" },
        { name: "Binuni", tag: "coastal" }, { name: "Biontong", tag: "inland" },
        { name: "Biontong I", tag: "inland" }, { name: "Biontong II", tag: "inland" },
        { name: "Bohabak I", tag: "agri" }, { name: "Bohabak II", tag: "agri" },
        { name: "Bohabak III", tag: "inland" }, { name: "Bohabak IV", tag: "inland" },
        { name: "Lipu Bogu", tag: "inland" }, { name: "Mokoditek", tag: "agri" },
        { name: "Mokoditek I", tag: "agri" }, { name: "Nagara", tag: "agri" },
        { name: "Nunuka", tag: "inland" }, { name: "Saleo", tag: "agri" },
        { name: "Saleo Satu", tag: "agri" }, { name: "Tanjung Labou", tag: "coastal" }
      ],
      priority: "Jalan kantong produksi & hilirisasi kelapa/kopra",
      character: "Kawasan perkebunan kelapa, kakao, dan pesisir Pantai Tinangoha yang asri.",
      baseColor: "#cee3be",
      polygon: "474,174 518,166 566,158 614,174 622,256 616,356 602,452 536,464 466,458 478,358 484,258",
      labelPos: { x: 546, y: 316 },
      capitalPos: { x: 548, y: 224 },
      initialSupport: 58
    },
    {
      id: "bintauna",
      name: "Bintauna",
      capital: "Bintauna",
      desaCount: 15,
      kelCount: 1,
      sampleDesa: ["Kel. Bintauna", "Batulintik", "Bintauna Pantai", "Minanga", "Bunong", "Huntuk", "Kopi", "Mome", "Padang", "Pimpi", "Talaga", "Voa'a"],
      desas: [
        { name: "Kel. Bintauna", tag: "inland" }, { name: "Batulintik", tag: "inland" },
        { name: "Bintauna Pantai", tag: "coastal" }, { name: "Bunia", tag: "agri" },
        { name: "Bunong", tag: "coastal" }, { name: "Huntuk", tag: "inland" },
        { name: "Kopi", tag: "agri" }, { name: "Kuhanga", tag: "inland" },
        { name: "Minanga", tag: "coastal" }, { name: "Mome", tag: "agri" },
        { name: "Padang", tag: "agri" }, { name: "Padang Barat", tag: "agri" },
        { name: "Pimpi", tag: "inland" }, { name: "Talaga", tag: "inland" },
        { name: "Vahuta", tag: "agri" }, { name: "Voa'a", tag: "coastal" }
      ],
      priority: "Dermaga nelayan, air bersih & wisata bahari",
      character: "Satu-satunya kecamatan dengan kelurahan (Kel. Bintauna) & pelabuhan pesisir bersejarah.",
      baseColor: "#dae8c6",
      polygon: "614,174 664,168 712,180 756,198 766,278 758,364 742,440 672,454 602,452 616,356 622,256",
      labelPos: { x: 686, y: 318 },
      capitalPos: { x: 688, y: 238 },
      initialSupport: 61
    },
    {
      id: "sangkub",
      name: "Sangkub",
      capital: "Sangkub I",
      desaCount: 16,
      kelCount: 0,
      sampleDesa: ["Sangkub I", "Sangkub II", "Sangkub III", "Sangkub Empat", "Sangkub Timur", "Busisingo", "Sang Tombolang", "Pangkusa", "Sampiro", "Sidodadi", "Tombolango", "Mokusato"],
      desas: [
        { name: "Ampeng Sembeka", tag: "agri" }, { name: "Busisingo", tag: "inland" },
        { name: "Busisingo Utara", tag: "coastal" }, { name: "Mokusato", tag: "agri" },
        { name: "Monompia", tag: "inland" }, { name: "Pangkusa", tag: "agri" },
        { name: "Sampiro", tag: "inland" }, { name: "Sang Tombolang", tag: "agri" },
        { name: "Sangkub I", tag: "agri" }, { name: "Sangkub II", tag: "agri" },
        { name: "Sangkub III", tag: "agri" }, { name: "Sangkub Empat", tag: "inland" },
        { name: "Sangkub Timur", tag: "coastal" }, { name: "Sidodadi", tag: "agri" },
        { name: "Suka Makmur", tag: "agri" }, { name: "Tombolango", tag: "coastal" }
      ],
      priority: "Irigasi lumbung padi & penguatan jalan Trans Sulawesi",
      character: "Lumbung pangan utama Bolmut di perbatasan timur (Kab. Bolaang Mongondow).",
      baseColor: "#cde2bb",
      polygon: "756,198 812,216 868,242 918,268 924,334 896,406 844,432 742,440 758,364 766,278",
      labelPos: { x: 834, y: 326 },
      capitalPos: { x: 822, y: 274 },
      initialSupport: 59
    }
  ];

  /* 7 Iconic Bolmut Landmarks */
  const LANDMARKS = [
    {
      id: "lm_kantor_bupati",
      name: "Kantor Bupati Bolmut",
      kecamatanId: "kaidipang",
      type: "gov",
      icon: "🏛️",
      x: 274,
      y: 232,
      desc: "Pusat pemerintahan Kabupaten Bolaang Mongondow Utara di Boroko, Kecamatan Kaidipang."
    },
    {
      id: "lm_batu_pinagut",
      name: "Pantai Batu Pinagut",
      kecamatanId: "kaidipang",
      type: "beach",
      icon: "🏖️",
      x: 236,
      y: 204,
      desc: "Primadona wisata pesisir Boroko dengan formasi batu besar & deretan pohon kelapa."
    },
    {
      id: "lm_keydupa",
      name: "Taman Kota Keydupa",
      kecamatanId: "kaidipang",
      type: "park",
      icon: "🌳",
      x: 294,
      y: 256,
      desc: "Ruang terbuka publik favorit warga Boroko untuk olahraga sore & kuliner santai."
    },
    {
      id: "lm_tanjung_buaya",
      name: "Pantai Tanjung Buaya",
      kecamatanId: "bolangitang_barat",
      type: "beach",
      icon: "🐊",
      x: 422,
      y: 170,
      desc: "Destinasi unik dengan lanskap tanjung karang menyerupai buaya dan air laut jernih."
    },
    {
      id: "lm_tinangoha",
      name: "Pantai Tinangoha",
      kecamatanId: "bolangitang_timur",
      type: "beach",
      icon: "🌴",
      x: 562,
      y: 168,
      desc: "Pesona pantai tenang di kawasan Binjeita, Bolangitang Timur."
    },
    {
      id: "lm_minanga",
      name: "Pantai Minanga & Pelabuhan",
      kecamatanId: "bintauna",
      type: "port",
      icon: "⚓",
      x: 696,
      y: 186,
      desc: "Akses maritim nelayan dan titik wisata bahari Kecamatan Bintauna."
    },
    {
      id: "lm_lumbung_sangkub",
      name: "Lumbung Padi Sangkub",
      kecamatanId: "sangkub",
      type: "agri",
      icon: "🌾",
      x: 842,
      y: 356,
      desc: "Hamparan sawah produktif penyangga ketahanan pangan Bolaang Mongondow Utara."
    }
  ];

  /* 25 Key OPD Kabupaten Bolaang Mongondow Utara (Nama Pejabat Fiktif Netral) */
  const OPDS = [
    { id: "setda", name: "Sekretariat Daerah (Setda)", short: "Setda", head: "Drs. Budi Santoso", category: "Pemerintahan", kinerja: 76, hubungan: 78, style: "pria_peci", skinTone: "sawo" },
    { id: "inspektorat", name: "Inspektorat Daerah", short: "Inspektorat", head: "Ir. Ratna Wijaya", category: "Pengawasan", kinerja: 74, hubungan: 70, style: "wanita_hijab", skinTone: "sawo" },
    { id: "satpolpp", name: "Satpol PP & Damkar", short: "Satpol PP", head: "Agus Pratama, S.STP", category: "Ketertiban", kinerja: 72, hubungan: 72, style: "pria_rambut", skinTone: "gelap" },
    { id: "dikbud", name: "Dinas Pendidikan & Kebudayaan", short: "Disdikbud", head: "Dra. Wulan Sari", category: "Layanan Dasar", kinerja: 69, hubungan: 71, style: "wanita_hijab", skinTone: "cerah" },
    { id: "dinkes", name: "Dinas Kesehatan", short: "Dinkes", head: "dr. Fajar Nugroho", category: "Layanan Dasar", kinerja: 71, hubungan: 73, style: "pria_rambut", skinTone: "sawo" },
    { id: "pupr", name: "Dinas Pekerjaan Umum & Tata Ruang", short: "PUPR", head: "Ir. Eko Ramadhan, ST", category: "Infrastruktur", kinerja: 65, hubungan: 68, style: "pria_peci", skinTone: "sawo" },
    { id: "perkim", name: "Dinas Perumahan & Permukiman", short: "Perkim", head: "Ir. Wahyu Hidayat", category: "Infrastruktur", kinerja: 66, hubungan: 69, style: "pria_rambut", skinTone: "cerah" },
    { id: "dinsos", name: "Dinas Sosial", short: "Dinsos", head: "Nadia Putri, S.Sos", category: "Sosial", kinerja: 70, hubungan: 74, style: "wanita_hijab", skinTone: "sawo" },
    { id: "p3ap2kb", name: "Dinas P3AP2KB", short: "P3AP2KB", head: "Rini Kartika", category: "Sosial", kinerja: 73, hubungan: 75, style: "wanita_sanggul", skinTone: "cerah" },
    { id: "dpmd", name: "Dinas Pemberdayaan Masyarakat & Desa", short: "DPMD", head: "Yusuf Kurniawan, S.Pd", category: "Pemerintahan", kinerja: 72, hubungan: 74, style: "pria_peci", skinTone: "sawo" },
    { id: "dishub", name: "Dinas Perhubungan", short: "Dishub", head: "Dimas Saputra", category: "Infrastruktur", kinerja: 68, hubungan: 70, style: "pria_rambut", skinTone: "gelap" },
    { id: "diskominfo", name: "Dinas Kominfo, Statistik & Persandian", short: "Diskominfo", head: "Rina Permata, S.Kom", category: "Layanan Publik", kinerja: 75, hubungan: 76, style: "wanita_hijab", skinTone: "cerah" },
    { id: "perindagkop", name: "Dinas Perindagkop & UKM", short: "Perindagkop", head: "Hadi Kusuma, SE", category: "Ekonomi", kinerja: 67, hubungan: 72, style: "pria_peci", skinTone: "sawo" },
    { id: "dpmptsp", name: "DPMPTSP (Perizinan Terpadu)", short: "DPMPTSP", head: "Fitri Handayani, S.IP", category: "Ekonomi", kinerja: 73, hubungan: 71, style: "wanita_hijab", skinTone: "sawo" },
    { id: "dispora", name: "Dinas Kepemudaan & Olahraga", short: "Dispora", head: "Rizal Mahendra, S.Pd", category: "Sosial", kinerja: 69, hubungan: 75, style: "pria_rambut", skinTone: "sawo" },
    { id: "dispar", name: "Dinas Pariwisata", short: "Dispar", head: "Melani Lestari, S.Par", category: "Ekonomi", kinerja: 70, hubungan: 76, style: "wanita_sanggul", skinTone: "cerah" },
    { id: "pertanian", name: "Dinas Pertanian", short: "Distan", head: "Ir. Suryo Wibowo", category: "Ekonomi", kinerja: 72, hubungan: 74, style: "pria_peci", skinTone: "gelap" },
    { id: "ketapang", name: "Dinas Ketahanan Pangan", short: "DKP", head: "Hj. Sri Rahayu", category: "Ekonomi", kinerja: 71, hubungan: 73, style: "wanita_hijab", skinTone: "sawo" },
    { id: "perikanan", name: "Dinas Perikanan", short: "DKP Laut", head: "Joko Susanto, S.Pi", category: "Ekonomi", kinerja: 69, hubungan: 71, style: "pria_rambut", skinTone: "gelap" },
    { id: "dlh", name: "Dinas Lingkungan Hidup", short: "DLH", head: "Samsul Arifin", category: "Lingkungan", kinerja: 66, hubungan: 69, style: "pria_peci", skinTone: "sawo" },
    { id: "bappelitbangda", name: "Bappelitbangda", short: "Bappeda", head: "Dr. Ir. Reza Pahlevi", category: "Perencanaan", kinerja: 77, hubungan: 76, style: "pria_rambut", skinTone: "cerah" },
    { id: "bkad", name: "Badan Keuangan & Aset Daerah", short: "BKAD", head: "Dewi Anggraini, SE", category: "Keuangan", kinerja: 74, hubungan: 72, style: "wanita_hijab", skinTone: "cerah" },
    { id: "bapenda", name: "Badan Pendapatan Daerah", short: "Bapenda", head: "H. Lukman Hakim, SE", category: "Keuangan", kinerja: 68, hubungan: 70, style: "pria_peci", skinTone: "sawo" },
    { id: "bkpsdm", name: "BKPSDM (Kepegawaian)", short: "BKPSDM", head: "Nuraini Puspita, SH", category: "Pemerintahan", kinerja: 73, hubungan: 72, style: "wanita_hijab", skinTone: "sawo" },
    { id: "bpbd", name: "BPBD (Penanggulangan Bencana)", short: "BPBD", head: "Arif Setiawan", category: "Lingkungan", kinerja: 75, hubungan: 74, style: "pria_rambut", skinTone: "gelap" }
  ];

  /* 5 Fictional DPRD Kab. Bolmut Factions (Total = 20 Seats) */
  const FACTIONS = [
    { id: "pesisir", name: "Fraksi Pesisir Utara", seats: 5, color: "#0f766e", leader: "H. Anwar Santoso", focus: "Perikanan, dermaga & abrasi pesisir", watchSector: "perikanan", support: 54 },
    { id: "bintang", name: "Fraksi Bintang Timur", seats: 4, color: "#1d4ed8", leader: "Hj. Kartika Dewi", focus: "Pendidikan, kesehatan & layanan dasar", watchSector: "pendidikan", support: 51 },
    { id: "kelapa", name: "Fraksi Tunas Kelapa", seats: 4, color: "#ca8a04", leader: "Sudirman Putra", focus: "Pertanian, kopra & jalan tani", watchSector: "pertanian", support: 50 },
    { id: "harmoni", name: "Fraksi Harmoni Rakyat", seats: 4, color: "#b91c1c", leader: "Rini Puspita", focus: "Transparansi APBD & kesejahteraan ASN", watchSector: "birokrasi", support: 48 },
    { id: "karya", name: "Fraksi Karya Mandiri", seats: 3, color: "#6d28d9", leader: "Bambang Wijaya", focus: "Pariwisata Batu Pinagut & UMKM", watchSector: "pariwisata", support: 55 }
  ];

  /* 4 Personal Executive Staff */
  const STAFF = [
    {
      id: "sekda",
      role: "Sekretaris Daerah",
      name: "Drs. Budi Santoso",
      taskLabel: "Koordinasi disiplin & tindak lanjut OPD otomatis (+kinerja)",
      semangat: 78,
      autoTask: true,
      style: "pria_peci",
      skinTone: "sawo"
    },
    {
      id: "prokompim",
      role: "Kabag Prokompim",
      name: "Maya Kusuma, S.IP",
      taskLabel: "Pantau opini warga & klarifikasi media (+kepercayaan)",
      semangat: 75,
      autoTask: true,
      style: "wanita_hijab",
      skinTone: "cerah"
    },
    {
      id: "sespri",
      role: "Sespri Bupati",
      name: "Bagus Pratama",
      taskLabel: "Saring surat & rapikan jadwal minggu depan (-stres)",
      semangat: 80,
      autoTask: false,
      style: "pria_rambut",
      skinTone: "sawo"
    },
    {
      id: "ajudan",
      role: "Ajudan Bupati",
      name: "Ilham Saputra, S.STP",
      taskLabel: "Kawal protokoler kunjungan lapangan (+dukungan wilayah)",
      semangat: 82,
      autoTask: false,
      style: "pria_rambut",
      skinTone: "gelap"
    }
  ];

  /* 3 BUMD / Unit Usaha Daerah */
  const BUMDS = [
    { id: "pdam", name: "Perumda Air Minum Bolmut", desc: "Layanan air bersih Boroko, Kaidipang & Bintauna", dividend: 1.6, health: 68 },
    { id: "pangan", name: "BUMD Pangan & Perikanan Utara", desc: "Serap gabah Sangkub & cold storage hasil tangkap", dividend: 2.1, health: 62 },
    { id: "wisata", name: "Unit Wisata Batu Pinagut", desc: "Pengelolaan retribusi & fasilitas wisata pesisir", dividend: 1.3, health: 70 }
  ];

  /* 10 Sector Indices */
  const SECTORS = [
    { id: "pendidikan", name: "Pendidikan", icon: "🎓", value: 62 },
    { id: "kesehatan", name: "Kesehatan", icon: "🏥", value: 60 },
    { id: "infrastruktur", name: "Infrastruktur & Jalan", icon: "🛣️", value: 54 },
    { id: "pertanian", name: "Pertanian & Pangan", icon: "🌾", value: 65 },
    { id: "perikanan", name: "Kelautan & Perikanan", icon: "🐟", value: 63 },
    { id: "pariwisata", name: "Pariwisata Pesisir", icon: "🏖️", value: 58 },
    { id: "ekonomi", name: "Ekonomi & UMKM", icon: "🛍️", value: 59 },
    { id: "birokrasi", name: "Tata Kelola Birokrasi", icon: "🏛️", value: 64 },
    { id: "lingkungan", name: "Lingkungan & Bencana", icon: "🌿", value: 57 },
    { id: "ketertiban", name: "Ketertiban Umum", icon: "🛡️", value: 67 }
  ];

  const FIRST_NAMES_M = ["Aldy", "Dedi", "Budi", "Agus", "Fajar", "Eko", "Hadi", "Rizal", "Dimas", "Wahyu", "Reza", "Arif"];
  const FIRST_NAMES_F = ["Rina", "Dewi", "Maya", "Wulan", "Nadia", "Fitri", "Melani", "Sri", "Putri", "Sari", "Indah", "Lestari"];
  const LAST_NAMES = ["Santoso", "Wijaya", "Pratama", "Nugroho", "Kusuma", "Saputra", "Ramadhan", "Permata", "Hidayat", "Kurniawan", "Setiawan", "Wibowo", "Handayani", "Puspita"];

  function randomName(genderHint) {
    const isFemale = genderHint === "f" ? true : genderHint === "m" ? false : Math.random() < 0.45;
    const pool = isFemale ? FIRST_NAMES_F : FIRST_NAMES_M;
    const first = pool[Math.floor(Math.random() * pool.length)];
    const last = LAST_NAMES[Math.floor(Math.random() * LAST_NAMES.length)];
    return `${first} ${last}`;
  }

  function getKecamatan(id) {
    return KECAMATAN.find((k) => k.id === id) || KECAMATAN[0];
  }

  function getOpd(id) {
    return OPDS.find((o) => o.id === id) || OPDS[0];
  }

  function randomDesa(kecId, tag) {
    const k = getKecamatan(kecId);
    const list = k.desas || (k.sampleDesa || []).map((n) => ({ name: n, tag: "inland" }));
    const filtered = tag ? list.filter((d) => d.tag === tag) : list;
    const pool = filtered.length ? filtered : list;
    return pool[Math.floor(Math.random() * pool.length)].name;
  }

  /* 3 Halal Personal Side Businesses for Dompet Tab */
  const BUSINESSES = [
    { id: "biz_kopi", icon: "☕", name: "Kedai Kopi & Kacang Goyang", desc: "Usaha kuliner lokal di sekitar Taman Keydupa Boroko.", cost: 12.0, monthlyIncome: 2.2 },
    { id: "biz_kelapa", icon: "🥥", name: "Kebun Kelapa & Kopra Keluarga", desc: "Pengolahan kopra & VCO skala keluarga di Kaidipang.", cost: 20.0, monthlyIncome: 3.8 },
    { id: "biz_homestay", icon: "🏡", name: "Homestay Pesisir Batu Pinagut", desc: "Penginapan wisata ramah keluarga menghadap Laut Sulawesi.", cost: 30.0, monthlyIncome: 5.8 }
  ];

  return {
    MONTHS: MONTHS,
    KECAMATAN: KECAMATAN,
    LANDMARKS: LANDMARKS,
    OPDS: OPDS,
    FACTIONS: FACTIONS,
    STAFF: STAFF,
    BUMDS: BUMDS,
    BUSINESSES: BUSINESSES,
    SECTORS: SECTORS,
    TOTAL_DESA: 106,
    TOTAL_KELURAHAN: 1,
    randomName: randomName,
    randomDesa: randomDesa,
    getKecamatan: getKecamatan,
    getOpd: getOpd
  };
})();
