export type Locale = "id" | "en";

export interface QuoteItem {
  id: string;
  arabic: string;
  transliteration: string;
  source: string;
  category: { id: string; en: string };
  translation: { id: string; en: string };
  reflection: { id: string; en: string };
}

export interface ProgramItem {
  id: string;
  code: string;
  ageRange: string;
  title: { id: string; en: string };
  subtitle: { id: string; en: string };
  description: { id: string; en: string };
  highlights: { id: string[]; en: string[] };
  badge: { id: string; en: string };
}

export interface TimelineEvent {
  year: string;
  hijri?: string;
  title: { id: string; en: string };
  category: { id: string; en: string };
  summary: { id: string; en: string };
  highlights: { id: string[]; en: string[] };
}

export interface GalleryPhoto {
  id: string;
  category: "imtihan-2023" | "maulid-2024";
  webp: string;
  avif: string;
  width: number;
  height: number;
  caption: { id: string; en: string };
  eventDate: string;
}

export const SCHOOL_INFO = {
  name: "Islamic School Al-Hidayah",
  shortName: "Al-Hidayah Ciaren",
  location: "Kp. Ciaren, Kec. Ciawi, Kab. Tasikmalaya, Jawa Barat",
  levels: ["PAUD", "TKQ", "TPQ", "MDTA / MDTU"],
  stats: [
    {
      value: "4",
      label: { id: "Jenjang Pendidikan", en: "Education Levels" },
      sub: "PAUD · TKQ · TPQ · MDTA",
    },
    {
      value: "25+",
      label: { id: "Santri Baru TKQ 2026", en: "New TKQ Students 2026" },
      sub: "TA 2026 · Kp. Ciaren",
    },
    {
      value: "Juz 1–21+",
      label: { id: "Capaian Munaqosah", en: "Munaqosah Mastery" },
      sub: "Iqra 1–6 & Al-Qur'an",
    },
    {
      value: "2023–2027",
      label: { id: "Jejak & FASI XIII", en: "Legacy & FASI XIII" },
      sub: "Imtihan · Maulid · Gappuci",
    },
  ],
};

export const HADITH_QUOTES: QuoteItem[] = [
  {
    id: "bukhari-quran",
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    transliteration: "Khairukum man ta'allamal-Qur'ana wa 'allamahu",
    source: "HR. Al-Bukhari No. 5027",
    category: { id: "Al-Qur'an", en: "Al-Qur'an" },
    translation: {
      id: "Sebaik-baik kalian adalah orang yang mempelajari Al-Qur'an dan mengajarkannya.",
      en: "The best among you are those who learn the Qur'an and teach it.",
    },
    reflection: {
      id: "Menjadi ruh utama pembelajaran Iqra 1–6, Tilawah, dan Munaqosah di TKQ–TPQ Al-Hidayah Ciaren.",
      en: "The guiding spirit behind Iqra 1–6, Tilawah, and Munaqosah assessments at Al-Hidayah Ciaren.",
    },
  },
  {
    id: "muslim-ilmu",
    arabic: "مَنْ سَلَكَ طَرِيقًا يَلْتَمِسُ فِيهِ عِلْمًا سَهَّلَ اللَّهُ لَهُ بِهِ طَرِيقًا إِلَى الْجَنَّةِ",
    transliteration: "Man salaka thariqan yaltamisu fihi 'ilman sahhalallahu lahu bihi thariqan ilal-jannah",
    source: "HR. Muslim No. 2699",
    category: { id: "Menuntut Ilmu", en: "Seeking Knowledge" },
    translation: {
      id: "Barang siapa menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan menuju surga.",
      en: "Whoever treads a path in search of knowledge, Allah will make easy for them the path to Paradise.",
    },
    reflection: {
      id: "Setiap langkah santri menuju madrasah di Kp. Ciaren adalah investasi akhirat yang mulia.",
      en: "Every step our students take toward the madrasah in Ciaren is a noble lifelong investment.",
    },
  },
  {
    id: "mujadilah-11",
    arabic: "يَرْفَعِ اللَّهُ الَّذِينَ آمَنُوا مِنكُمْ وَالَّذِينَ أُوتُوا الْعِلْمَ دَرَجَاتٍ",
    transliteration: "Yarfa'illahulladzina amanu minkum walladzina utul-'ilma darajat",
    source: "QS. Al-Mujadilah: 11",
    category: { id: "Iman & Ilmu", en: "Faith & Knowledge" },
    translation: {
      id: "Allah akan mengangkat (derajat) orang-orang yang beriman di antaramu dan orang-orang yang diberi ilmu beberapa derajat.",
      en: "Allah will elevate those who have believed among you and those who were given knowledge by degrees.",
    },
    reflection: {
      id: "Memadukan keimanan, adab, dan kecerdasan generasi Qur'ani sejak usia dini.",
      en: "Uniting faith, noble character, and early-childhood Qur'anic excellence.",
    },
  },
  {
    id: "nisa-103",
    arabic: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",
    transliteration: "Innash-shalata kanat 'alal-mu'minina kitaban mawquta",
    source: "QS. An-Nisa: 103",
    category: { id: "Sholat Tepat Waktu", en: "Timely Prayer" },
    translation: {
      id: "Sungguh, sholat itu adalah kewajiban yang ditentukan waktunya atas orang-orang yang beriman.",
      en: "Indeed, prayer has been decreed upon the believers a decree of specified times.",
    },
    reflection: {
      id: "Tema utama naskah Ceramah Agama Islam TKA Al-Hidayah untuk FASI XIII 2027: Sholat di Awal Waktu.",
      en: "Core theme of Al-Hidayah's TKA Islamic Speech manuscript for FASI XIII 2027: Praying on Time.",
    },
  },
  {
    id: "tirmidzi-akhlak",
    arabic: "أَكْمَلُ الْمُؤْمِنِينَ إِيمَانًا أَحْسَنُهُمْ خُلُقًا",
    transliteration: "Akmalul-mu'minina imanan ahsanuhum khuluqa",
    source: "HR. At-Tirmidzi No. 1162",
    category: { id: "Akhlak Mulia", en: "Noble Character" },
    translation: {
      id: "Orang mukmin yang paling sempurna imannya adalah yang paling baik akhlaknya.",
      en: "The most complete of the believers in faith are those with the best character.",
    },
    reflection: {
      id: "Dibiasakan lewat doa harian, nadom adab, bakti kepada orang tua, dan hormat kepada ustadz/ustadzah.",
      en: "Cultivated daily through supplications, Sundanese-Islamic nadom, and respect for parents and teachers.",
    },
  },
  {
    id: "muslim-sedekah-jariyah",
    arabic: "إِذَا مَاتَ الْإِنْسَانُ انْقَطَعَ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ",
    transliteration: "Idza matal-insanu inqatha'a 'amaluhu illa min tsalats: shadaqatin jariyatin, aw 'ilmin yuntafa'u bihi, aw waladin shalihin yad'u lahu",
    source: "HR. Muslim No. 1631",
    category: { id: "Anak Sholeh", en: "Righteous Child" },
    translation: {
      id: "Apabila manusia meninggal dunia, terputuslah amalnya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, atau anak sholeh yang mendoakannya.",
      en: "When a person dies, their deeds end except for three: ongoing charity, beneficial knowledge, or a righteous child who prays for them.",
    },
    reflection: {
      id: "Amanah besar orang tua & madrasah dalam mencetak santri yang mendoakan kedua orang tuanya.",
      en: "The sacred trust shared by parents and the madrasah in raising righteous children.",
    },
  },
];

export const PROGRAMS: ProgramItem[] = [
  {
    id: "paud-tkq",
    code: "01 // PAUD & TKQ",
    ageRange: "4–6 Tahun",
    title: {
      id: "PAUD & Taman Kanak-Kanak Al-Qur'an",
      en: "Early Childhood & Qur'anic Kindergarten",
    },
    subtitle: {
      id: "Fondasi Cinta Al-Qur'an & Doa Harian",
      en: "Foundation of Qur'anic Love & Daily Duas",
    },
    description: {
      id: "Membimbing anak usia dini mengenal huruf hijaiyah melalui metode Iqra, hafalan surah-surah pendek (Al-Fatihah, An-Nas, Al-Falaq), doa harian, serta gerak & lagu Islami yang ceria.",
      en: "Guiding young children to master Arabic letters via Iqra, memorize short surahs (Al-Fatihah, An-Nas, Al-Falaq), daily duas, and joyful Islamic movement & songs.",
    },
    highlights: {
      id: [
        "Iqra Jilid 1–3 & Pengenalan Makharijul Huruf",
        "Hafalan Surah Al-Fatihah, An-Nas, Al-Falaq, Al-Fil",
        "Doa Mau Tidur, Mau Makan & Doa Kedua Orang Tua",
        "Mars Maulid Tiba, Guruku Tersayang & Gerak Lagu",
      ],
      en: [
        "Iqra Volumes 1–3 & Arabic Articulation",
        "Short Surahs: Al-Fatihah, An-Nas, Al-Falaq, Al-Fil",
        "Daily Duas & Prayer for Parents",
        "Joyful Islamic Songs & Creative Arts",
      ],
    },
    badge: { id: "25+ Santri Baru 2026", en: "25+ New Students 2026" },
  },
  {
    id: "tpq",
    code: "02 // TPQ A & B",
    ageRange: "7–10 Tahun",
    title: {
      id: "Taman Pendidikan Al-Qur'an (TPQ)",
      en: "Al-Qur'an Education Center (TPQ)",
    },
    subtitle: {
      id: "Tajwid, Tahsin & Persiapan Munaqosah",
      en: "Tajwid, Tahsin & Munaqosah Readiness",
    },
    description: {
      id: "Penguatan bacaan dari Iqra Jilid 3–6 menuju Al-Qur'an bertajwid (Juz 1 hingga Juz 21+), hafalan Ayat Kursi, At-Takatsur, Al-Ma'un, serta pembinaan mental tampil di Munaqosah & FASI.",
      en: "Advancing from Iqra 3–6 into fluent Tajwid Qur'an recitation (Juz 1 up to Juz 21+), Ayat Kursi, At-Takatsur, Al-Ma'un, and stage confidence for Munaqosah & FASI.",
    },
    highlights: {
      id: [
        "Kurikulum Berjenjang: Iqra 6 hingga Al-Qur'an Juz 21",
        "Ujian Munaqosah Resmi Al-Hidayah Ciaren",
        "Nadom 20 Sifat Wajib Allah & Putra Kanjeng Nabi",
        "Latihan Ceramah Agama Islam (TKA FASI XIII)",
      ],
      en: [
        "Tiered Mastery: Iqra 6 to Al-Qur'an Juz 21",
        "Official Munaqosah Assessment",
        "Nadom 20 Attributes of Allah & Prophetic Lineage",
        "Islamic Public Speaking (FASI XIII TKA Prep)",
      ],
    },
    badge: { id: "Munaqosah Aktif", en: "Active Munaqosah" },
  },
  {
    id: "mdta",
    code: "03 // MDTA / MDTU",
    ageRange: "8–12 Tahun",
    title: {
      id: "Madrasah Diniyah Takmiliyah Awaliyah",
      en: "Islamic Elementary Diniyah (MDTA / MDTU)",
    },
    subtitle: {
      id: "Ilmu Fiqih, Aqidah, Akhlak & Sholawat",
      en: "Fiqh, Aqidah, Character & Sholawat",
    },
    description: {
      id: "Pendalaman ilmu keislaman terstruktur: Nadom Fardu Wudhu, Aqidah Ahlussunnah, hafalan Al-Qadr dan At-Tin beserta terjemahannya, Sholawat Nariyah, hingga kelulusan kelas 6.",
      en: "Structured Islamic studies covering Fardu Wudhu Nadom, Aqidah, Surah Al-Qadr & At-Tin with translations, Sholawat Nariyah, up to Grade 6 graduation.",
    },
    highlights: {
      id: [
        "Nadom Fardu Wudhu & Praktik Ibadah Sholat",
        "Hafalan Al-Qadr, At-Tin & Terjemahan",
        "Pembacaan Sholawat Nariyah & Mars Diniyah",
        "Wisuda & Perpisahan Kelas 6 MDTA",
      ],
      en: [
        "Fardu Wudhu Nadom & Prayer Practice",
        "Surah Al-Qadr & At-Tin with Meaning",
        "Sholawat Nariyah & Mars Diniyah Choir",
        "Grade 6 Graduation & Farewell Ceremony",
      ],
    },
    badge: { id: "Kelas 1–6", en: "Grades 1–6" },
  },
  {
    id: "gappuci-fasi",
    code: "04 // KOMUNITAS & PRESTASI",
    ageRange: "Lintas Usia",
    title: {
      id: "Pengajian Gappuci & Kafilah FASI XIII",
      en: "Gappuci Majelis & FASI XIII Delegation",
    },
    subtitle: {
      id: "Sinergi Orang Tua, DKM, dan Prestasi Santri",
      en: "Community Synergy & Santri Competitions",
    },
    description: {
      id: "Wadah silaturahmi warga Kp. Ciaren melalui Pengajian Gabungan (Gappuci), peringatan Maulid Nabi SAW, Imtihan tahunan, serta pembinaan intensif kafilah lomba FASI XIII 2027.",
      en: "Uniting the Kp. Ciaren community through Pengajian Gabungan (Gappuci), Maulid Nabi SAW celebrations, annual Imtihan, and FASI XIII 2027 competition coaching.",
    },
    highlights: {
      id: [
        "Pengajian Gabungan (Gappuci) Kp. Ciaren",
        "Naskah Pidato FASI XIII: Sholat di Awal Waktu",
        "Pentas Seni & Peragaan Busana Muslim",
        "Penghargaan Santri Berprestasi Setiap Tahun",
      ],
      en: [
        "Gappuci Community Islamic Gathering",
        "FASI XIII Speech: Praying at the Earliest Time",
        "Islamic Performing Arts & Modest Fashion Showcase",
        "Annual Top-Achieving Santri Awards",
      ],
    },
    badge: { id: "Road to FASI XIII 2027", en: "Road to FASI XIII 2027" },
  },
];

export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: "2023",
    title: {
      id: "Imtihan & Cinematic Kenaikan Kelas",
      en: "Imtihan & Annual Advancement Showcase",
    },
    category: { id: "Evaluasi & Pentas", en: "Evaluation & Stage" },
    summary: {
      id: "Dokumentasi bersejarah ujian akhir tahun (Imtihan) santri Al-Hidayah Ciaren lengkap dengan pentas kreasi dan apresiasi wali murid.",
      en: "Historic documentation of the annual Imtihan examination at Al-Hidayah Ciaren with student performances and parent appreciation.",
    },
    highlights: {
      id: ["Ujian Terbuka Santri", "Dokumentasi Sinematik 2023", "Silaturahmi Wali Murid"],
      en: ["Public Student Examination", "2023 Cinematic Archive", "Parent-Teacher Gathering"],
    },
  },
  {
    year: "2024",
    hijri: "12 Rabi'ul Awal 1446 H",
    title: {
      id: "Muludan, Pentas Seni & Pengajian Gappuci",
      en: "Maulid Nabi, Arts Festival & Gappuci Gathering",
    },
    category: { id: "Peringatan Hari Besar", en: "Islamic Celebration" },
    summary: {
      id: "Peringatan Maulid Nabi Muhammad SAW (16 September 2024) bersama DKM, Komite Madrasah, RW/RT Kp. Ciaren, serta penampilan hadroh, nadom, dan gerak lagu santri.",
      en: "Maulid Nabi Muhammad SAW celebration (Sept 16, 2024) uniting DKM, school committee, and Kp. Ciaren leaders with student nadom and arts performances.",
    },
    highlights: {
      id: ["72+ Dokumentasi Foto Muludan", "Nadom & Sholawat Nariyah", "Penghargaan Santri Berprestasi"],
      en: ["72+ Captured Event Moments", "Nadom & Sholawat Nariyah", "Outstanding Santri Awards"],
    },
  },
  {
    year: "2025",
    hijri: "28 Rabi'ul Awal 1447 H",
    title: {
      id: "Perpisahan Kelas 6 & Maulid Nabi SAW 2025",
      en: "Grade 6 Graduation & Maulid Nabi SAW 2025",
    },
    category: { id: "Kelulusan & Milad", en: "Graduation & Milestone" },
    summary: {
      id: "Pelepasan penuh haru siswa-siswi kelas 6 oleh Ketua POM & Kepala Sekolah, dilanjutkan peringatan Maulid Nabi SAW pada 21 September 2025.",
      en: "Heartfelt Grade 6 farewell led by the Parent Association & Principal, followed by the Sept 21, 2025 Maulid Nabi SAW commemoration.",
    },
    highlights: {
      id: ["Sambutan Perpisahan Kelas 6", "Pembaharuan Data Kelas TPQ B", "Maulid & Kreasi Seni 1447 H"],
      en: ["Grade 6 Valedictory Address", "TPQ Class B Cohort Growth", "1447 H Maulid Arts Showcase"],
    },
  },
  {
    year: "2026–2027",
    title: {
      id: "Munaqosah, 25 Santri Baru & Road to FASI XIII",
      en: "Munaqosah, 25 New Santri & Road to FASI XIII",
    },
    category: { id: "Masa Depan Qur'ani", en: "Qur'anic Future" },
    summary: {
      id: "Pendataan 25 santri baru TKQ TA 2026, ujian Munaqosah (Iqra 3–6 hingga Al-Qur'an Juz 21), serta penyusunan naskah Ceramah Agama Islam & hafalan surah menuju FASI XIII 2027.",
      en: "Enrollment of 25 new TKQ students for AY 2026, Munaqosah evaluations (Iqra 3–6 to Juz 21), and intensive FASI XIII 2027 speech & surah preparation.",
    },
    highlights: {
      id: ["25 Santri Baru TKQ TA 2026", "Munaqosah Al-Baqarah s/d Al-Ahzab", "Naskah FASI XIII: Sholat di Awal Waktu"],
      en: ["25 New TKQ Students AY 2026", "Munaqosah up to Surah Al-Ahzab", "FASI XIII Speech: Timely Prayer"],
    },
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "imtihan-2023-01",
    category: "imtihan-2023",
    webp: "/images/events/imtihan-2023-01.webp",
    avif: "/images/events/imtihan-2023-01.avif",
    width: 1200,
    height: 900,
    caption: {
      id: "Suasana Imtihan & Pentas Santri Al-Hidayah Ciaren 2023",
      en: "Imtihan & Student Showcase Atmosphere at Al-Hidayah Ciaren 2023",
    },
    eventDate: "Juli 2023",
  },
  {
    id: "imtihan-2023-02",
    category: "imtihan-2023",
    webp: "/images/events/imtihan-2023-02.webp",
    avif: "/images/events/imtihan-2023-02.avif",
    width: 1200,
    height: 900,
    caption: {
      id: "Kebersamaan Santri & Wali Murid pada Imtihan 2023",
      en: "Students & Parents Together at Imtihan 2023",
    },
    eventDate: "Juli 2023",
  },
  {
    id: "imtihan-2023-03",
    category: "imtihan-2023",
    webp: "/images/events/imtihan-2023-03.webp",
    avif: "/images/events/imtihan-2023-03.avif",
    width: 1200,
    height: 900,
    caption: {
      id: "Momen Apresiasi & Kelulusan Imtihan Al-Hidayah 2023",
      en: "Appreciation & Advancement Moment at Imtihan 2023",
    },
    eventDate: "Juli 2023",
  },
  {
    id: "maulid-2024-04",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-04.webp",
    avif: "/images/events/maulid-2024-04.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Pembukaan Maulid Nabi SAW & Pentas Seni 2024",
      en: "Maulid Nabi SAW & Arts Festival Opening 2024",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-05",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-05.webp",
    avif: "/images/events/maulid-2024-05.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Penampilan Hafalan Surah Pendek Santri TKQ-TPQ",
      en: "TKQ-TPQ Short Surah Recitation Performance",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-06",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-06.webp",
    avif: "/images/events/maulid-2024-06.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Kreasi Seni & Busana Muslim Anak-anak Al-Hidayah",
      en: "Islamic Performing Arts & Modest Fashion Showcase",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-07",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-07.webp",
    avif: "/images/events/maulid-2024-07.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Pembacaan Nadom & Sholawat Bersama di Panggung Muludan",
      en: "Collective Nadom & Sholawat on the Maulid Stage",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-08",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-08.webp",
    avif: "/images/events/maulid-2024-08.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Antusiasme Santri & Jamaah Pengajian Kp. Ciaren",
      en: "Enthusiasm of Santri & Kp. Ciaren Community",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-09",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-09.webp",
    avif: "/images/events/maulid-2024-09.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Gerak & Lagu Islami Penuh Keceriaan Santri",
      en: "Joyful Islamic Movement & Song by Our Students",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-10",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-10.webp",
    avif: "/images/events/maulid-2024-10.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Penampilan Grup Santri MDTA Al-Hidayah Ciaren",
      en: "MDTA Al-Hidayah Ciaren Group Performance",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-11",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-11.webp",
    avif: "/images/events/maulid-2024-11.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Doa Bersama & Penghargaan Santri Berprestasi",
      en: "Collective Prayer & Outstanding Santri Awards",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-12",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-12.webp",
    avif: "/images/events/maulid-2024-12.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Dokumentasi Panggung Kreasi Seni Muludan 2024",
      en: "Muludan 2024 Creative Arts Stage Documentation",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-13",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-13.webp",
    avif: "/images/events/maulid-2024-13.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Kekompakan Ustadz, Ustadzah & Panitia Acara",
      en: "Unity of Teachers & Event Committee",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-14",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-14.webp",
    avif: "/images/events/maulid-2024-14.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Semangat Generasi Qur'ani Kp. Ciaren",
      en: "Spirit of the Qur'anic Generation in Kp. Ciaren",
    },
    eventDate: "16 Sept 2024",
  },
  {
    id: "maulid-2024-15",
    category: "maulid-2024",
    webp: "/images/events/maulid-2024-15.webp",
    avif: "/images/events/maulid-2024-15.avif",
    width: 1200,
    height: 1600,
    caption: {
      id: "Penutupan Muludan & Silaturahmi Warga Ciaren",
      en: "Closing of Maulid & Ciaren Community Fellowship",
    },
    eventDate: "16 Sept 2024",
  },
];

export const MARQUEE_TOKENS = [
  "TKQ · TPQ · MDTA · PAUD",
  "KP. CIAREN · CIAWI · TASIKMALAYA",
  "MUNAQOSAH IQRA & AL-QUR'AN",
  "PENGAJIAN GABUNGAN GAPPUCI",
  "ROAD TO FASI XIII 2027",
  "MAULID NABI MUHAMMAD SAW",
  "IMTIHAN & PENTAS SENI",
  "SHOLAT DI AWAL WAKTU",
];

export const FASI_CURRICULUM_HIGHLIGHTS = {
  speechTitle: {
    id: "Naskah Ceramah Agama Islam TKA — FASI XIII 2027",
    en: "TKA Islamic Speech Manuscript — FASI XIII 2027",
  },
  speechTheme: {
    id: "Sholat di Awal Waktu (Berdasarkan QS. An-Nisa: 103)",
    en: "Praying at the Earliest Time (Based on QS. An-Nisa: 103)",
  },
  surahs: [
    "Al-Fatihah (7 Ayat)",
    "An-Nas (6 Ayat)",
    "Al-Falaq (5 Ayat)",
    "Al-Fil (5 Ayat)",
    "At-Takatsur (8 Ayat)",
    "Al-Ma'un (7 Ayat)",
    "Al-Qadr (5 Ayat)",
    "At-Tin (8 Ayat)",
    "Ayat Kursi",
  ],
  nadoms: [
    "Nadom 20 Sifat Wajib Allah",
    "Nadom Fardu Wudhu",
    "Nadom Putra Kanjeng Nabi",
    "Nadom Gusti Urang",
    "Sholawat Nariyah",
    "Mars Diniyah & Guruku Tersayang",
  ],
};
