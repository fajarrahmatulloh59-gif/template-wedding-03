import { WeddingData, GuestWish } from '../types/wedding';

export const initialWeddingData: WeddingData = {
  coverTitle: "OUR LOVE STORY",
  coverSubtitle: "The Wedding Celebration of",
  weddingDate: "2026-12-20T08:00:00",
  weddingTime: "08.00 WIB - Selesai",
  
  groom: {
    fullName: "Ahmad Fauzi Rahman, S.T.",
    nickname: "Ahmad",
    fatherName: "Bpk. Ir. H. Bambang Sudarmono",
    motherName: "Ibu Hj. Siti Nurjanah",
    photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    instagram: "ahmadfauzi_r",
    bio: "Pria yang menemukan rumah di dalam senyuman hangat sang kekasih hati.",
  },

  bride: {
    fullName: "Aisyah Putri Rahmania, S.Farm.",
    nickname: "Aisyah",
    fatherName: "Bpk. Drs. H. Suryanto",
    motherName: "Ibu Hj. Ratna Indrayani",
    photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    instagram: "aisyah.rahmania",
    bio: "Wanita yang percaya bahwa takdir indah selalu bermula dari ketulusan doa.",
  },

  akad: {
    title: "Akad Nikah",
    day: "Minggu",
    date: "20 Desember 2026",
    time: "08.00 - 10.00 WIB",
    venueName: "The Glass House — Pine Hill Garden",
    address: "Jl. Maribaya Timur No. 128, Lembang, Bandung Barat, Jawa Barat 40391",
    googleMapsUrl: "https://maps.google.com/?q=Pine+Hill+Lembang+Bandung",
    note: "Diharapkan hadir 15 menit sebelum prosesi ijab kabul dimulai untuk menjaga kekhidmatan acara.",
  },

  resepsi: {
    title: "Resepsi Pernikahan",
    day: "Minggu",
    date: "20 Desember 2026",
    time: "11.00 - 14.30 WIB",
    venueName: "The Botanical Grand Lawn",
    address: "Pine Hill Garden, Jl. Maribaya Timur No. 128, Lembang, Jawa Barat",
    googleMapsUrl: "https://maps.google.com/?q=Pine+Hill+Lembang+Bandung",
    note: "Acara ramah tamah, jamuan makan siang bernuansa taman, dan sesi foto bersama pengantin.",
  },

  quotes: [
    {
      id: "ar-rum-21",
      title: "QS. Ar-Rum : 21",
      quoteText: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً",
      translation: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
      source: "Al-Qur'an Surah Ar-Rum Ayat 21",
      category: "islamic",
    },
    {
      id: "romantic-journal",
      title: "Wedding Journal Quote",
      quoteText: "Every love story is beautiful, but ours is our favorite.",
      translation: "Setiap kisah cinta memiliki keindahannya sendiri, namun kisah perjalanan kita adalah yang paling kami syukuri.",
      source: "Wedding Romance Journal",
      category: "romantic",
    },
    {
      id: "corinthians-13",
      title: "1 Korintus 13:4-7",
      quoteText: "Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong. Kasih menutupi segala sesuatu, percaya segala sesuatu, mengharapkan segala sesuatu, sabar menanggung segala sesuatu.",
      translation: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud.",
      source: "1 Korintus 13:4-7",
      category: "christian",
    },
    {
      id: "antoine-quote",
      title: "Antoine de Saint-Exupéry",
      quoteText: "Love does not consist in gazing at each other, but in looking outward together in the same direction.",
      translation: "Cinta sejati bukanlah saling memandang satu sama lain, melainkan melangkah bersama menatap masa depan ke arah yang sama.",
      source: "Antoine de Saint-Exupéry",
      category: "general",
    },
  ],
  activeQuoteId: "ar-rum-21",

  loveStories: [
    {
      id: "story-1",
      year: "2022",
      dateStr: "14 Mei 2022",
      title: "Pertemuan Pertama di Sudut Perpustakaan",
      description: "Berawal dari secangkir kopi dan buku yang sama di perpustakaan kampus Bandung. Percakapan singkat yang tak disengaja itu ternyata menjadi awal dari perjalanan panjang kami berdua.",
      photoUrl: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "story-2",
      year: "2023",
      dateStr: "28 Oktober 2023",
      title: "Janji di Kebun Raya",
      description: "Di bawah rindangnya pepohonan Kebun Raya Bogor, kami saling mengucap komitmen untuk saling menemani, mendukung cita-cita masing-masing, dan belajar bersama mengarungi waktu.",
      photoUrl: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "story-3",
      year: "2025",
      dateStr: "17 Agustus 2025",
      title: "Untaian Doa & Pertunangan",
      description: "Dengan restu kedua orang tua dan keluarga besar, kami meresmikan ikatan pertunangan kami dalam suasana hangat nan penuh rasa haru dan syukur.",
      photoUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "story-4",
      year: "2026",
      dateStr: "20 Desember 2026",
      title: "Awal Babak Baru Selamanya",
      description: "Hari yang kami nanti telah tiba. Kami menyatukan dua hati dalam ikatan suci pernikahan di hadapan Sang Maha Kuasa, keluarga, dan para sahabat tercinta.",
      photoUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=600&q=80",
    },
  ],

  gallery: [
    {
      id: "gal-1",
      url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
      caption: "Momen hangat di bawah naungan pohon pinus yang syahdu",
      orientation: "portrait",
      rotation: -1.5,
    },
    {
      id: "gal-2",
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
      caption: "Buket bunga segar dan jemari yang saling bertaut erat",
      orientation: "landscape",
      rotation: 1.2,
    },
    {
      id: "gal-3",
      url: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
      caption: "Dekorasi taman botani penuh nuansa sage green dan dusty rose",
      orientation: "square",
      rotation: -2,
    },
    {
      id: "gal-4",
      url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=85",
      caption: "Langkah pasti menuju gerbang kebahagiaan seumur hidup",
      orientation: "portrait",
      rotation: 1.8,
    },
    {
      id: "gal-5",
      url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85",
      caption: "Tawa ceria di antara semilir angin kebun teh Lembang",
      orientation: "square",
      rotation: -1.2,
    },
    {
      id: "gal-6",
      url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1000&q=85",
      caption: "Senja temaram yang menjadi saksi janji suci kami",
      orientation: "landscape",
      rotation: 0.8,
    },
    {
      id: "gal-7",
      url: "https://images.unsplash.com/photo-1544077960-604201fe74bc?auto=format&fit=crop&w=1000&q=85",
      caption: "Cincin pertunangan di atas daun eucalyptus yang segar",
      orientation: "portrait",
      rotation: -2.2,
    },
    {
      id: "gal-8",
      url: "https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=85",
      caption: "Tatapan penuh cinta di teras kaca bernuansa alam",
      orientation: "portrait",
      rotation: 1.5,
    },
  ],

  bankAccounts: [
    {
      id: "bank-1",
      bankName: "Bank Central Asia (BCA)",
      accountNumber: "8420918231",
      accountHolder: "Ahmad Fauzi Rahman",
      logoType: "bca",
    },
    {
      id: "bank-2",
      bankName: "Bank Syariah Indonesia (BSI)",
      accountNumber: "7129038411",
      accountHolder: "Aisyah Putri Rahmania",
      logoType: "bsi",
    },
    {
      id: "bank-3",
      bankName: "Bank Mandiri",
      accountNumber: "1310018492019",
      accountHolder: "Ahmad Fauzi Rahman",
      logoType: "mandiri",
    },
  ],

  physicalGiftAddress: {
    recipient: "Ahmad Fauzi & Aisyah Putri",
    address: "Jl. Flamboyan Botanical No. 18, Dago Atas, Coblong, Kota Bandung, Jawa Barat 40135",
    phone: "+62 812-3456-7890",
  },

  dressCode: {
    title: "Dress Code & Panduan Busana",
    description: "Kami menyarankan para tamu undangan mengenakan busana bernuansa Natural Botanical atau Earthy Tones agar selaras dengan suasana pesta kebun kami.",
    colors: [
      { name: "Sage Green", hex: "#7D9080" },
      { name: "Warm Cream", hex: "#F3ECE2" },
      { name: "Soft Beige", hex: "#D8CEBD" },
      { name: "Dusty Rose", hex: "#C48B90" },
      { name: "Earthy Brown", hex: "#5C4D44" },
    ],
  },

  options: {
    showLoveStory: true,
    showGallery: true,
    showResepsi: true,
    showQuote: true,
    showMusic: true,
    showGift: true,
    showDressCode: true,
  },

  music: {
    title: "Acoustic Garden Romance",
    artist: "Acoustic Guitar & Piano Serenade",
    autoPlayOnOpen: true,
  },
};

export const sampleInitialWishes: GuestWish[] = [
  {
    id: "wish-1",
    name: "Dimas & Sarah",
    attendance: "hadir",
    guestCount: 2,
    message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Selamat menempuh hidup baru Ahmad dan Aisyah! Semoga menjadi keluarga yang sakinah, mawaddah, wa rahmah. Aamiin!",
    timestamp: "2 jam yang lalu",
    avatarSeed: 1,
  },
  {
    id: "wish-2",
    name: "dr. Hendra Setiawan",
    attendance: "hadir",
    guestCount: 2,
    message: "Selamat untuk kedua mempelai! Turut berbahagia untuk Ahmad & Aisyah. Konsep undangannya keren banget, asri dan sangat elegan. Sampai jumpa di Lembang!",
    timestamp: "5 jam yang lalu",
    avatarSeed: 2,
  },
  {
    id: "wish-3",
    name: "Rania & Keluarga",
    attendance: "hadir",
    guestCount: 3,
    message: "Aisyah sayang, selamat yaaa! Nggak nyangka udah di tahap ini. Semoga pernikahan kalian selalu diliputi ketenangan, rezeki melimpah, dan berkah berlimpah.",
    timestamp: "1 hari yang lalu",
    avatarSeed: 3,
  },
  {
    id: "wish-4",
    name: "Budi Prasetyo (Alumni ITB)",
    attendance: "ragu",
    guestCount: 1,
    message: "Selamat ya Mad! Semoga lancar sampai hari H. Insya Allah diusahakan hadir bro!",
    timestamp: "1 hari yang lalu",
    avatarSeed: 4,
  },
];
