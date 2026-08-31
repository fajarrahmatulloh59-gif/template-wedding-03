export interface CouplePerson {
  fullName: string;
  nickname: string;
  fatherName: string;
  motherName: string;
  photoUrl: string;
  instagram?: string;
  bio?: string;
}

export interface EventDetail {
  title: string;
  day: string;
  date: string;
  time: string;
  venueName: string;
  address: string;
  googleMapsUrl: string;
  note?: string;
}

export interface LoveStoryMilestone {
  id: string;
  year: string;
  title: string;
  description: string;
  photoUrl?: string;
  dateStr?: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  orientation?: 'landscape' | 'portrait' | 'square';
  rotation?: number; // small tilt for polaroid scrapbook feel
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  logoType?: 'bca' | 'mandiri' | 'bni' | 'bri' | 'bsi' | 'gopay' | 'qris';
}

export interface GuestWish {
  id: string;
  name: string;
  attendance: 'hadir' | 'tidak_hadir' | 'ragu';
  guestCount: number;
  message: string;
  timestamp: string;
  avatarSeed?: number;
}

export interface QuoteItem {
  id: string;
  title: string;
  quoteText: string;
  translation?: string;
  source: string;
  category: 'islamic' | 'christian' | 'romantic' | 'general';
}

export interface WeddingData {
  groom: CouplePerson;
  bride: CouplePerson;
  coverTitle: string;
  coverSubtitle: string;
  weddingDate: string; // ISO string or YYYY-MM-DD
  weddingTime: string;
  akad: EventDetail;
  resepsi: EventDetail;
  quotes: QuoteItem[];
  activeQuoteId: string;
  loveStories: LoveStoryMilestone[];
  gallery: GalleryPhoto[];
  bankAccounts: BankAccount[];
  physicalGiftAddress: {
    recipient: string;
    address: string;
    phone: string;
  };
  dressCode?: {
    title: string;
    description: string;
    colors: { name: string; hex: string }[];
  };
  options: {
    showLoveStory: boolean;
    showGallery: boolean;
    showResepsi: boolean;
    showQuote: boolean;
    showMusic: boolean;
    showGift: boolean;
    showDressCode: boolean;
  };
  music: {
    title: string;
    artist: string;
    audioUrl?: string;
    autoPlayOnOpen: boolean;
  };
}
