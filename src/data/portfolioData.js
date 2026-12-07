export const profileData = {
  name: 'Dio Faiz Rizqullah',
  shortName: 'Dio Faiz',
  brand: 'DioFaiz.id',
  location: 'Malang, Jawa Timur / Kutai Timur',
  rotatingRoles: [
    'Industrial Engineer',
    'Ergonomics & Human Factors',
    'OHS & Quality Analyst',
    'Data & Process Improvement',
  ],
  heroBio:
    'Lulusan Teknik Industri Universitas Brawijaya (IPK 3.46/4.00) dengan fokus pada ergonomi, human factors, K3/OHS, analisis sistem kerja, dan pengolahan data fisiologis untuk meningkatkan efektivitas operasional.',
  aboutBio: [
    'Saya adalah lulusan Teknik Industri Universitas Brawijaya yang menggabungkan pendekatan analisis sistem kerja, ergonomi, dan manajemen risiko K3/OHS untuk memecahkan masalah operasional di lapangan.',
    'Berpengalaman melakukan riset beban kerja kognitif berbasis telemetri EEG dan simulator mengemudi, serta inspeksi ergonomi postur kerja pengelasan menggunakan metode REBA di industri perkapalan PT PAL Indonesia.',
  ],
  email: 'diofaizrizqullah@gmail.com',
  phone: '+62 812-5394-4308',
  whatsappUrl: 'https://wa.me/6281253944308',
  linkedinUrl: 'https://www.linkedin.com/in/diofaiz/',
  instagramUrl: 'https://www.instagram.com/diofaiz/',
  instagramHandle: '@diofaiz',
};

export const statsData = [
  { value: '4', label: 'Proyek & Publikasi', detail: 'Riset, Industri & UMKM' },
  { value: '8', label: 'Sertifikasi', detail: 'ISO, AK3U, OHS & Data' },
  { value: '4', label: 'Prestasi', detail: 'Kompetisi & Beasiswa' },
  { value: '3.46', label: 'IPK / 4.00', detail: 'S1 Teknik Industri UB' },
];

export const educationData = [
  {
    institution: 'Universitas Brawijaya',
    degree: 'S1 Teknik Industri (Bachelor of Engineering)',
    period: 'Sep 2022 – Jul 2026',
    highlight: 'IPK 3.46 / 4.00 · Malang, Jawa Timur',
    notes:
      'Fokus pada Ergonomi, Perancangan Sistem Kerja, Manajemen Risiko K3/OHS, dan Pengolahan Data Fisiologis.',
  },
];

export const experienceData = [
  {
    organization: 'PT PAL Indonesia',
    role: 'Commercial Ship Division — On Job Trainee (Departemen Erection)',
    period: 'Jan 2025 – Mar 2025',
    highlights: [
      'Mengobservasi alur manufaktur dan inspeksi kualitas pada proyek kapal Frigate Merah Putih.',
      'Mengidentifikasi cacat las di lapangan sebagai bahan evaluasi kualitas dan perbaikan proses.',
      'Menganalisis postur kerja pengelasan dengan metode REBA (Operator 1 skor +9, Operator 2 skor +8 — High Risk) dan menyusun rekomendasi ergonomi & OHS.',
    ],
  },
  {
    organization: 'Ergonomics, Work Design, and Product Innovation (EWD-PI) Laboratory',
    role: 'Coordinator of Integrated Company System Design Practicum & Head of External Relations',
    period: 'Mei 2024 – Mar 2026',
    highlights: [
      'Coordinator of Integrated Company System Design Practicum (2025–2026): Mengelola jadwal, alokasi sumber daya, dan supervisi asisten praktikum perancangan sistem perusahaan terintegrasi.',
      'Head of External Relations & Branding Division (2025–2026): Memimpin komunikasi eksternal, kemitraan institusional, dan branding laboratorium.',
      'Staff of Marketing & External Relations (2024–2025): Mendampingi praktikum ergonomi, perancangan kerja, dan antropometri.',
    ],
  },
  {
    organization: 'HMTI Universitas Brawijaya & Kepanitiaan',
    role: 'External Relations HMTI-UB · Media Staff Kongres Mahasiswa Teknik',
    period: 'Agu 2023 – Feb 2025',
    highlights: [
      'External Relations HMTI-UB (Mar 2024 – Feb 2025): Koordinasi pihak eksternal dan kesiapan operasional Kongres Mahasiswa Teknik.',
      'Head of Media Division Campus Visit 2024 & Head of PDD Training Keilmuan 2023.',
      'Staff Publikasi & Dokumentasi: Sagraha Ngabdi 2023, E-ART 2023, 18th IE UB Anniversary.',
    ],
  },
];

export const projectsData = [
  {
    id: 'undergraduate-thesis',
    category: 'Riset & Telemetri',
    title: 'Driver Performance & EEG Telemetry',
    subtitle:
      'Evaluation of Response Time and Noise Parameters Based on Improved Driver Performance Through Physiological Measurements',
    summary:
      'Penelitian eksperimen dalam climate chamber untuk mengevaluasi pengaruh kebisingan lalu lintas dan beban kognitif terhadap performa mengemudi serta gelombang otak EEG dan detak jantung.',
    metrics: [
      'p-value = 0.044 < 0.05 (Gamma)',
      '120 Interval Time-Series',
      'BrainLink Lite v2.0 EEG',
      'ETS2 Driving Simulator',
    ],
    problem:
      'Paparan kebisingan lalu lintas dan beban kerja kognitif (N-back digit recall) berpotensi menurunkan waktu respons dan stabilitas performa pengemudi.',
    methodology:
      'Perekaman real-time performa mengemudi pada simulator ETS2 disertai pengukuran gelombang otak menggunakan BrainLink Lite v2.0 EEG dan detak jantung dengan Coospo HW807 Armband. Dataset multi-subjek diselaraskan berdasarkan zona waktu, dibersihkan, dan dicocokkan per interval N-back.',
    results: [
      'Uji statistik menunjukkan perlakuan kebisingan lalu lintas berpengaruh signifikan terhadap aktivitas gelombang otak Gamma (p-value = 0.044 < 0.05).',
      'Analisis deret waktu selama 120 interval memperlihatkan pemisahan konsisten pada Gamma relative power antara skenario S1 dan S2.',
      'Metrik Theta (p=0.275), Alpha (p=0.219), Beta (p=0.878), dan Heart Rate (p=0.699) tidak menunjukkan perbedaan signifikan.',
    ],
    recommendations: [],
    tools: ['Microsoft Excel', 'IBM SPSS', 'BrainLink EEG', 'ETS2 Simulator', 'VS Code', 'OBS Studio'],
  },
  {
    id: 'pt-pal-reba',
    category: 'Industri & K3/OHS',
    title: 'REBA Welding Posture Assessment — PT PAL Indonesia',
    subtitle:
      'Analysis of Operator Work Posture Using the Rapid Entire Body Assessment (REBA) Method in the Welding Process',
    summary:
      'Evaluasi risiko muskuloskeletal (MSDs) pada operator pengelasan Divisi Kapal Niaga (Departemen Erection) PT PAL Indonesia akibat postur kerja statis.',
    metrics: [
      'Operator 1: Skor REBA +9 (High Risk)',
      'Operator 2: Skor REBA +8 (High Risk)',
      '6 Jam/Hari Posisi Jongkok & Membungkuk',
    ],
    problem:
      'Operator las bekerja dalam posisi jongkok dan membungkuk terus-menerus selama 6 jam per hari karena penempatan objek kerja yang rendah, memicu kelelahan dan risiko MSDs pada punggung (otot erector spinae), leher, dan kaki.',
    methodology:
      'Observasi lapangan langsung dan pengukuran sudut segmen tubuh (leher, batang tubuh, kaki, lengan atas/bawah, pergelangan tangan) menggunakan lembar kerja Rapid Entire Body Assessment (REBA).',
    results: [
      'Operator 1 memperoleh skor akhir REBA +9 (Risiko Tinggi — perlu perubahan ergonomi segera).',
      'Operator 2 memperoleh skor akhir REBA +8 (Risiko Tinggi — perlu perubahan ergonomi segera).',
      'Bagian punggung (otot erector spinae) menanggung beban statis paling dominan selama proses pengelasan.',
    ],
    recommendations: [
      'Postural Recovery Exercise (PRE): Program peregangan dan pengkondisian tulang belakang rutin 2–3 kali per minggu.',
      'Edukasi & Sosialisasi: Pelatihan berkala mengenai postur kerja ergonomis dan kebugaran fisik sebelum bekerja.',
      'Evaluasi OHS: Peninjauan standar K3 khusus desain stasiun kerja pengelasan.',
    ],
    tools: ['REBA Worksheet', 'Microsoft Word', 'SketchUp', 'OHS Evaluation'],
  },
  {
    id: 'capstone-tempeh-tool',
    category: 'Perancangan Produk',
    title: 'Alat Pengiris Tempe Ergonomis — UMKM Keripik Tempe Amanah',
    subtitle:
      'Capstone Project: Design of a Tempeh Slicing Tool for Amanah Tempeh Chips Micro, Small, and Medium Enterprises (MSME)',
    summary:
      'Perancangan alat pengiris tempe berbasis prinsip ergonomi dan antropometri untuk meningkatkan efisiensi produksi, konsistensi ketebalan irisan, serta keselamatan kerja di UMKM.',
    metrics: [
      'Berbasis Antropometri Pekerja',
      'Optimasi Keselamatan & Efisiensi',
      'Capstone Project Teknik Industri',
    ],
    problem:
      'Proses pengirisan tempe manual pada UMKM berisiko menimbulkan cedera tangan, ketebalan irisan tidak seragam, dan kelelahan berulang pada pekerja.',
    methodology:
      'Analisis kebutuhan pengguna UMKM, pengukuran dimensi antropometri tangan dan jangkauan kerja, serta pemodelan desain alat bantu pengiris menggunakan perangkat lunak CAD 3D.',
    results: [
      'Menghasilkan rancangan alat pengiris tempe ergonomis yang disesuaikan dengan postur kerja alami operator UMKM.',
      'Mendukung keseragaman hasil potongan dan mengurangi paparan risiko sayatan langsung pada tangan.',
    ],
    recommendations: [],
    tools: ['SketchUp', 'Anthropometry', 'Work System Design', 'Product Design'],
  },
  {
    id: 'ewd-pi-article',
    category: 'Publikasi Ilmiah',
    title: 'Analisis Efek Rekam Medis Elektronik terhadap Eye Stress',
    subtitle:
      'EWD-PI Laboratory Article: Analysis of the Effects of Electronic Medical Records Use on Eye Stress',
    summary:
      'Publikasi artikel laboratorium EWD-PI yang mengkaji dampak penggunaan sistem Rekam Medis Elektronik (EMR) terhadap kelelahan visual dan stres mata tenaga kerja.',
    metrics: [
      'Publikasi Lab EWD-PI',
      'Fokus Ergonomi Visual',
      'Evaluasi Beban Kerja Kognitif',
    ],
    problem:
      'Digitalisasi pencatatan medis meningkatkan durasi paparan layar operator kesehatan yang berpotensi memicu kelelahan visual (eye stress).',
    methodology:
      'Kajian literatur dan analisis parameter ergonomi visual serta durasi interaksi antarmuka Rekam Medis Elektronik.',
    results: [
      'Mengidentifikasi faktor pencahayaan, kontras antarmuka, dan durasi paparan layar sebagai pemicu utama stres mata.',
      'Merumuskan rekomendasi ergonomi stasiun kerja komputer untuk meminimalkan ketegangan visual.',
    ],
    recommendations: [],
    tools: ['Human Factors', 'Visual Ergonomics', 'IBM SPSS', 'Research Writing'],
  },
];

export const certificationsData = [
  {
    title: 'ISO 9001:2015 — Quality Management System',
    issuer: 'PT. Inspirasi Duta Energi Abadi',
    year: 'Sep 2026',
    tag: 'ISO / Quality',
  },
  {
    title: 'ISO 14001:2015 — Environmental Management System',
    issuer: 'PT. Inspirasi Duta Energi Abadi',
    year: 'Sep 2026',
    tag: 'ISO / Environment',
  },
  {
    title: 'ISO 45001:2018 — Occupational Health & Safety Management',
    issuer: 'PT. Inspirasi Duta Energi Abadi',
    year: 'Sep 2026',
    tag: 'ISO / OHS',
  },
  {
    title: 'ISO 31000 — Risk Management Standard',
    issuer: 'PT. Inspirasi Duta Energi Abadi',
    year: 'Sep 2026',
    tag: 'Risk Management',
  },
  {
    title: 'Training & Diklat Ahli K3 Umum (AK3U) Batch 61',
    issuer: 'Miners Education',
    year: 'Agu 2026',
    tag: 'K3 / OHS',
  },
  {
    title: 'Investigasi Kecelakaan Kerja & Root Cause Analysis di Pertambangan',
    issuer: 'Miners Education',
    year: 'Sep 2026',
    tag: 'RCA / Mining',
  },
  {
    title: 'Occupational Health & Safety EWD-PI Laboratory Training',
    issuer: 'PJK3 Malang',
    year: 'Lab OHS',
    tag: 'K3 / Lab',
  },
  {
    title: 'Google Analytics Certification',
    issuer: 'Google Skillshop',
    year: 'Des 2025',
    tag: 'Data Analytics',
  },
];

export const achievementsData = [
  {
    title: '2nd Winner of PKM-K INCREASE',
    org: 'Teknik Industri Universitas Brawijaya',
    detail:
      'Meraih Juara 2 dari sekitar 200 peserta Teknik Industri melalui proyek pengembangan produk kesehatan inovatif dan terpilih maju ke tingkat fakultas.',
  },
  {
    title: 'Paskibraka Kabupaten Kutai Timur',
    org: 'Kabupaten Kutai Timur (2021)',
    detail:
      'Terpilih sebagai 1 dari 12 peserta terbaik dari sekitar 300 kandidat se-Kabupaten Kutai Timur melalui proses seleksi multi-tahap.',
  },
  {
    title: 'Duta Pancasila (Pancasila Ambassador)',
    org: 'Badan Pembinaan Ideologi Pancasila (BPIP) Kutai Timur',
    detail:
      'Dilantik sebagai angkatan perdana Duta Pancasila Kabupaten Kutai Timur pada tahun 2022 mewakili Purna Paskibraka Indonesia.',
  },
  {
    title: 'Awardee Beasiswa Kutim – Tuntas',
    org: 'Pemerintah Kabupaten Kutai Timur',
    detail:
      'Penerima beasiswa kompetitif yang diseleksi dari puluhan ribu pendaftar untuk mendukung penuh pendidikan sarjana S1.',
  },
];

export const skillGroupsData = [
  {
    group: 'Engineering & K3 (OHS)',
    items: [
      'REBA & Ergonomics',
      'Work System Design',
      'ISO 9001 / 14001 / 45001 / 31000',
      'AK3U & Risk Assessment',
      'Root Cause Analysis (RCA)',
      'Quality Inspection',
      'Production Planning',
      'Continuous Improvement',
    ],
  },
  {
    group: 'Data, Telemetri & Office',
    items: [
      'Microsoft Excel',
      'IBM SPSS',
      'BrainLink EEG Telemetry',
      'Google Analytics',
      'Microsoft Word & PowerPoint',
      'Microsoft Forms',
    ],
  },
  {
    group: 'Desain CAD & Media Visual',
    items: [
      'SketchUp 3D',
      'CorelDRAW',
      'Canva',
      'Adobe Premiere Pro',
      'Adobe Lightroom',
    ],
  },
  {
    group: 'Soft Skills & Bahasa',
    items: [
      'Leadership & Project Coordination',
      'Analytical & Critical Thinking',
      'Stakeholder Communication',
      'Problem Solving & Negotiation',
      'Bahasa Indonesia (Native)',
      'English (TOEFL Predict 580/677 · BLC 537/677 · EF SET 58/100)',
    ],
  },
];
