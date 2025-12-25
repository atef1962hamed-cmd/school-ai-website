
export type Language = 'ar' | 'en';

export interface Book {
  id: string;
  title: string;
  author: string;
  summary: string;
  category: string;
  rating: number;
  cover: string;
  isPopular?: boolean;
}

export interface Achievement {
  id: string;
  title: string;
  value: number;
  icon: string;
  color: string;
}

export interface ClubEvent {
  id: string;
  date: string;
  title: string;
  description: string;
  type: 'workshop' | 'meeting' | 'competition';
}

export interface TranslationSchema {
  navHome: string;
  navLibrary: string;
  navAbout: string;
  navJoin: string;
  heroTitle: string;
  heroSub: string;
  heroCTA: string;
  bookOfMonth: string;
  latestBooks: string;
  achievementsTitle: string;
  categories: {
    adventure: string;
    fantasy: string;
    science: string;
    realStories: string;
  };
  footerAbout: string;
  footerLinks: string;
  footerContact: string;
}
