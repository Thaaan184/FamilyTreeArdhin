import { Member, Relationship, Marriage } from '@/types/family';

export const initialMembers: Member[] = [
  // ==========================================
  // GENERASI 1: SESEPUH / SIMBAH
  // ==========================================
  {
    id: "gen1-kakek",
    full_name: "Kakek [Nama Sesepuh Laki-laki]",
    nickname: "Mbah Kakung",
    gender: "M",
    birth_date: "1928-05-12",
    birth_place: "Yogyakarta",
    death_date: "2012-10-18",
    is_alive: false,
    photo_url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80",
    bio: "Sesepuh dan perintis garis keturunan keluarga besar [Nama Trah]. Beliau dikenal bersahaja, gemar bercocok tanam, berjiwa pengayom, dan selalu menanamkan nilai kerukunan serta gotong royong kepada seluruh anak cucu.",
    city: "Yogyakarta",
    generation_level: 1,
    occupation: "Pamong Praja & Pengajar (Purnatugas)",
    education: "Pendidikan Guru & Sekolah Menengah Klasik",
    notes: "Pesan beliau: 'Rukun agawe santosa, crah agawe bubrah' (Kerukunan menciptakan kekuatan)."
  },
  {
    id: "gen1-nenek",
    full_name: "Nenek [Nama Sesepuh Perempuan]",
    nickname: "Mbah Putri",
    gender: "F",
    birth_date: "1934-08-20",
    birth_place: "Surakarta (Solo)",
    death_date: "2018-04-05",
    is_alive: false,
    photo_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80",
    bio: "Pendamping setia sesepuh, sosok ibu yang penuh kelembutan dan kebijaksanaan. Terkenal mahir membatik, memasak kuliner tradisional keluarga, dan selalu menyambut hangat kepulangan setiap sanak famili.",
    city: "Yogyakarta",
    generation_level: 1,
    occupation: "Ibu Rumah Tangga & Pengrajin Batik Tradisional",
    education: "Sekolah Keputrian",
    notes: "Selalu mengingatkan pentingnya menjaga silaturahmi saat momen Idul Fitri dan libur akhir tahun."
  },

  // ==========================================
  // GENERASI 2: CABANG 1 (ANAK SULUNG & MENANTU)
  // ==========================================
  {
    id: "gen2-anak1",
    full_name: "Anak Sulung [Nama Lengkap]",
    nickname: "Pakde Sulung",
    gender: "M",
    birth_date: "1958-03-14",
    birth_place: "Yogyakarta",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
    bio: "Anak pertama yang mengemban peran sebagai teladan bagi adik-adiknya. Berpengalaman puluhan tahun di bidang teknik sipil dan gemar mendokumentasikan catatan silsilah trah sejak muda.",
    phone: "081234567801",
    city: "Jakarta Selatan",
    generation_level: 2,
    occupation: "Insinyur Sipil (Purnatugas)",
    education: "S1 Teknik Sipil",
    branch_name: "Cabang 1 (Sulung)",
    order_in_generation: 1
  },
  {
    id: "gen2-menantu1",
    full_name: "Menantu 1 [Nama Lengkap]",
    nickname: "Bude Ratna",
    gender: "F",
    birth_date: "1962-09-08",
    birth_place: "Semarang",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80",
    bio: "Menantu dari cabang sulung. Sosok yang ramah, gemar berkebun, dan aktif mengkoordinir arisan keluarga trah per tiga bulan sekali.",
    phone: "081234567802",
    city: "Jakarta Selatan",
    generation_level: 2,
    occupation: "Pendidik & Aktivis Komunitas",
    education: "S1 Sastra & Pendidikan",
    branch_name: "Cabang 1 (Sulung)"
  },

  // ==========================================
  // GENERASI 2: CABANG 2 (ANAK KEDUA & MENANTU)
  // ==========================================
  {
    id: "gen2-anak2",
    full_name: "Anak Kedua [Nama Lengkap]",
    nickname: "Budhe Endang",
    gender: "F",
    birth_date: "1964-11-25",
    birth_place: "Yogyakarta",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
    bio: "Anak kedua yang berprofesi di bidang kesehatan. Dikenal sangat perhatian terhadap kesehatan seluruh anggota trah serta selalu menjadi tuan rumah yang hangat di Surabaya.",
    phone: "081234567803",
    city: "Surabaya",
    generation_level: 2,
    occupation: "Dokter Spesialis Anak",
    education: "Spesialis Kedokteran Anak",
    branch_name: "Cabang 2 (Tengah)",
    order_in_generation: 2
  },
  {
    id: "gen2-menantu2",
    full_name: "Menantu 2 [Nama Lengkap]",
    nickname: "Pakde Agus",
    gender: "M",
    birth_date: "1961-06-17",
    birth_place: "Madiun",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
    bio: "Menantu dari cabang kedua. Dosen senior yang menggemari diskusi sejarah Nusantara dan rajin mengabadikan foto pada setiap reuni keluarga.",
    phone: "081234567804",
    city: "Surabaya",
    generation_level: 2,
    occupation: "Dosen & Peneliti Universitas",
    education: "Doktor Ilmu Teknik",
    branch_name: "Cabang 2 (Tengah)"
  },

  // ==========================================
  // GENERASI 2: CABANG 3 (ANAK KETIGA / BUNGSU & MENANTU)
  // ==========================================
  {
    id: "gen2-anak3",
    full_name: "Anak Ketiga / Bungsu [Nama Lengkap]",
    nickname: "Om Hendra",
    gender: "M",
    birth_date: "1972-02-19",
    birth_place: "Yogyakarta",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    bio: "Anak bungsu yang berjiwa dinamis dan kreatif. Aktif di sektor wirausaha serta menjadi inisiator digitalisasi buku silsilah trah agar mudah dibaca di smartphone.",
    phone: "081234567805",
    city: "Bandung",
    generation_level: 2,
    occupation: "Wirausahawan & Konsultan Bisnis",
    education: "Magister Manajemen",
    branch_name: "Cabang 3 (Bungsu)",
    order_in_generation: 3
  },
  {
    id: "gen2-menantu3",
    full_name: "Menantu 3 [Nama Lengkap]",
    nickname: "Tante Novi",
    gender: "F",
    birth_date: "1975-07-30",
    birth_place: "Bandung",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=400&auto=format&fit=crop&q=80",
    bio: "Menantu dari cabang bungsu. Gemar membuat kreasi kue tradisional dan modern yang sering menjadi hidangan favorit saat syawalan keluarga besar.",
    phone: "081234567806",
    city: "Bandung",
    generation_level: 2,
    occupation: "Praktisi Pendidikan & Kuliner",
    education: "S1 Pendidikan",
    branch_name: "Cabang 3 (Bungsu)"
  },

  // ==========================================
  // GENERASI 3: CUCU-CUCU CABANG 1
  // ==========================================
  {
    id: "gen3-cucu1-1",
    full_name: "Cucu 1 (Cabang 1) [Nama Lengkap]",
    nickname: "Mas Dimas",
    gender: "M",
    birth_date: "1989-01-22",
    birth_place: "Jakarta",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80",
    bio: "Cucu pertama dari cabang sulung. Berkarir di bidang rekayasa perangkat lunak dan menjadi pengelola teknis website silsilah keluarga besar ini.",
    phone: "081234567811",
    city: "Jakarta Selatan",
    generation_level: 3,
    occupation: "Senior Software Engineer",
    education: "S1 Ilmu Komputer",
    branch_name: "Cabang 1 (Sulung)",
    order_in_generation: 1
  },
  {
    id: "gen3-cucu1-2",
    full_name: "Cucu 2 (Cabang 1) [Nama Lengkap]",
    nickname: "Mbak Anisa",
    gender: "F",
    birth_date: "1994-08-16",
    birth_place: "Jakarta",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80",
    bio: "Cucu kedua dari cabang sulung. Berprofesi sebagai perancang tata kota dan arsitektur lansekap, hobi fotografi analog dan melukis.",
    phone: "081234567812",
    city: "Tangerang Selatan",
    generation_level: 3,
    occupation: "Arsitek & Desainer Urban",
    education: "S1 Arsitektur Lansekap",
    branch_name: "Cabang 1 (Sulung)",
    order_in_generation: 2
  },

  // ==========================================
  // GENERASI 3: CUCU-CUCU CABANG 2
  // ==========================================
  {
    id: "gen3-cucu2-1",
    full_name: "Cucu 3 (Cabang 2) [Nama Lengkap]",
    nickname: "Mas Farhan",
    gender: "M",
    birth_date: "1992-04-10",
    birth_place: "Surabaya",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
    bio: "Cucu pertama dari cabang kedua. Meneruskan jejak di dunia medis sebagai dokter umum di rumah sakit daerah Surabaya.",
    phone: "081234567813",
    city: "Surabaya",
    generation_level: 3,
    occupation: "Dokter Umum",
    education: "Profesi Dokter",
    branch_name: "Cabang 2 (Tengah)",
    order_in_generation: 1
  },
  {
    id: "gen3-cucu2-2",
    full_name: "Cucu 4 (Cabang 2) [Nama Lengkap]",
    nickname: "Mbak Nadia",
    gender: "F",
    birth_date: "1997-12-05",
    birth_place: "Surabaya",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
    bio: "Cucu kedua dari cabang kedua. Berkarir di bidang desain komunikasi visual dan riset warisan budaya daerah.",
    phone: "081234567814",
    city: "Malang",
    generation_level: 3,
    occupation: "Creative Content Strategist",
    education: "S1 Desain Komunikasi Visual",
    branch_name: "Cabang 2 (Tengah)",
    order_in_generation: 2
  },

  // ==========================================
  // GENERASI 3: CUCU-CUCU CABANG 3
  // ==========================================
  {
    id: "gen3-cucu3-1",
    full_name: "Cucu 5 (Cabang 3) [Nama Lengkap]",
    nickname: "Mas Rizky",
    gender: "M",
    birth_date: "1999-06-28",
    birth_place: "Bandung",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80",
    bio: "Cucu pertama dari cabang bungsu. Bekerja sebagai analis data dan aktif mengabadikan dokumentasi video aerial keluarga saat liburan bersama.",
    phone: "081234567815",
    city: "Bandung",
    generation_level: 3,
    occupation: "Data Analyst",
    education: "S1 Statistika & Sains Data",
    branch_name: "Cabang 3 (Bungsu)",
    order_in_generation: 1
  },
  {
    id: "gen3-cucu3-2",
    full_name: "Cucu 6 (Cabang 3) [Nama Lengkap]",
    nickname: "Dek Kayla",
    gender: "F",
    birth_date: "2004-10-15",
    birth_place: "Bandung",
    is_alive: true,
    photo_url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80",
    bio: "Cucu bungsu dari cabang ketiga. Mahasiswi yang aktif di organisasi kemahasiswaan dan hobi fotografi potret.",
    phone: "081234567816",
    city: "Yogyakarta",
    generation_level: 3,
    occupation: "Mahasiswi Ilmu Komunikasi",
    education: "Sedang Menempuh S1",
    branch_name: "Cabang 3 (Bungsu)",
    order_in_generation: 2
  }
];

export const initialMarriages: Marriage[] = [
  // Pernikahan Gen 1: Sesepuh Kakek + Nenek
  {
    id: "m-gen1",
    spouse1_id: "gen1-kakek",
    spouse2_id: "gen1-nenek",
    marriage_date: "1954-07-12",
    status: "widowed"
  },
  // Pernikahan Gen 2: Cabang 1
  {
    id: "m-gen2-c1",
    spouse1_id: "gen2-anak1",
    spouse2_id: "gen2-menantu1",
    marriage_date: "1987-05-20",
    status: "active"
  },
  // Pernikahan Gen 2: Cabang 2
  {
    id: "m-gen2-c2",
    spouse1_id: "gen2-anak2",
    spouse2_id: "gen2-menantu2",
    marriage_date: "1990-09-15",
    status: "active"
  },
  // Pernikahan Gen 2: Cabang 3
  {
    id: "m-gen2-c3",
    spouse1_id: "gen2-anak3",
    spouse2_id: "gen2-menantu3",
    marriage_date: "1998-03-29",
    status: "active"
  }
];

export const initialRelationships: Relationship[] = [
  // Orang Tua ke Anak Generasi 2 (Kakek & Nenek -> Anak 1, 2, 3)
  { id: "r-kakek-anak1", parent_id: "gen1-kakek", child_id: "gen2-anak1", type: "biological" },
  { id: "r-nenek-anak1", parent_id: "gen1-nenek", child_id: "gen2-anak1", type: "biological" },

  { id: "r-kakek-anak2", parent_id: "gen1-kakek", child_id: "gen2-anak2", type: "biological" },
  { id: "r-nenek-anak2", parent_id: "gen1-nenek", child_id: "gen2-anak2", type: "biological" },

  { id: "r-kakek-anak3", parent_id: "gen1-kakek", child_id: "gen2-anak3", type: "biological" },
  { id: "r-nenek-anak3", parent_id: "gen1-nenek", child_id: "gen2-anak3", type: "biological" },

  // Cabang 1: Anak 1 + Menantu 1 -> Cucu 1-1, Cucu 1-2
  { id: "r-anak1-cucu11", parent_id: "gen2-anak1", child_id: "gen3-cucu1-1", type: "biological" },
  { id: "r-menantu1-cucu11", parent_id: "gen2-menantu1", child_id: "gen3-cucu1-1", type: "biological" },

  { id: "r-anak1-cucu12", parent_id: "gen2-anak1", child_id: "gen3-cucu1-2", type: "biological" },
  { id: "r-menantu1-cucu12", parent_id: "gen2-menantu1", child_id: "gen3-cucu1-2", type: "biological" },

  // Cabang 2: Anak 2 + Menantu 2 -> Cucu 2-1, Cucu 2-2
  { id: "r-anak2-cucu21", parent_id: "gen2-anak2", child_id: "gen3-cucu2-1", type: "biological" },
  { id: "r-menantu2-cucu21", parent_id: "gen2-menantu2", child_id: "gen3-cucu2-1", type: "biological" },

  { id: "r-anak2-cucu22", parent_id: "gen2-anak2", child_id: "gen3-cucu2-2", type: "biological" },
  { id: "r-menantu2-cucu22", parent_id: "gen2-menantu2", child_id: "gen3-cucu2-2", type: "biological" },

  // Cabang 3: Anak 3 + Menantu 3 -> Cucu 3-1, Cucu 3-2
  { id: "r-anak3-cucu31", parent_id: "gen2-anak3", child_id: "gen3-cucu3-1", type: "biological" },
  { id: "r-menantu3-cucu31", parent_id: "gen2-menantu3", child_id: "gen3-cucu3-1", type: "biological" },

  { id: "r-anak3-cucu32", parent_id: "gen2-anak3", child_id: "gen3-cucu3-2", type: "biological" },
  { id: "r-menantu3-cucu32", parent_id: "gen2-menantu3", child_id: "gen3-cucu3-2", type: "biological" }
];
