
import React from 'react';
import { Book, Achievement, ClubEvent, TranslationSchema } from './types';

export const BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Secret Galaxy',
    author: 'Leo Star',
    summary: 'Join Captain Nova on a journey through the stars to find the lost diamond nebula.',
    category: 'adventure',
    rating: 4.8,
    cover: 'https://picsum.photos/seed/book1/400/600',
    isPopular: true,
  },
  {
    id: '2',
    title: 'مغامرات في الغابة',
    author: 'أمل سعيد',
    summary: 'رحلة استكشافية مليئة بالأسرار في أعماق الغابات العربية القديمة.',
    category: 'adventure',
    rating: 4.9,
    cover: 'https://picsum.photos/seed/book2/400/600',
    isPopular: true,
  },
  {
    id: '3',
    title: 'The AI Buddy',
    author: 'Tech Guru',
    summary: 'A story of a boy who builds a robot that learns how to dream.',
    category: 'science',
    rating: 4.5,
    cover: 'https://picsum.photos/seed/book3/400/600',
  },
  {
    id: '4',
    title: 'أسرار الفيزياء',
    author: 'د. خالد',
    summary: 'كتاب يبسط أعقد قوانين الكون بأسلوب قصصي ممتع للطلاب.',
    category: 'science',
    rating: 4.7,
    cover: 'https://picsum.photos/seed/book4/400/600',
  },
  {
    id: '5',
    title: 'Dragon Rider',
    author: 'Fairy Wings',
    summary: 'In a world where dragons are friends, one girl must protect the last egg.',
    category: 'fantasy',
    rating: 5.0,
    cover: 'https://picsum.photos/seed/book5/400/600',
    isPopular: true,
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: '1', title: 'Books Read', value: 1240, icon: '📚', color: 'bg-brand-purple' },
  { id: '2', title: 'Active Members', value: 450, icon: '✨', color: 'bg-brand-pink' },
  { id: '3', title: 'Workshops', value: 32, icon: '🎨', color: 'bg-brand-yellow' },
  { id: '4', title: 'Reviews', value: 890, icon: '⭐', color: 'bg-brand-teal' },
];

export const EVENTS: ClubEvent[] = [
  { id: '1', date: '2024-10-15', title: 'Creative Writing Workshop', description: 'Learn how to build characters.', type: 'workshop' },
  { id: '2', date: '2024-10-22', title: 'Monthly Book Talk', description: 'Discussing "The Secret Galaxy".', type: 'meeting' },
  { id: '3', date: '2024-11-05', title: 'Reading Competition', description: 'Who can read the most this month?', type: 'competition' },
];

export const TRANSLATIONS: Record<'en' | 'ar', TranslationSchema> = {
  en: {
    navHome: 'Home',
    navLibrary: 'Library',
    navAbout: 'About',
    navJoin: 'Join Us',
    heroTitle: 'Unlock Your Imagination!',
    heroSub: 'Dive into worlds you never knew existed. The School Read Club is your ticket to adventure.',
    heroCTA: 'Join the Journey',
    bookOfMonth: 'Book of the Month',
    latestBooks: 'Latest Arrivals',
    achievementsTitle: 'Our Reader Achievements',
    categories: {
      adventure: 'Adventure',
      fantasy: 'Fantasy',
      science: 'Science',
      realStories: 'Real Life'
    },
    footerAbout: 'The hub for young readers to explore, share, and grow.',
    footerLinks: 'Quick Links',
    footerContact: 'Contact Us'
  },
  ar: {
    navHome: 'الرئيسية',
    navLibrary: 'المكتبة',
    navAbout: 'عن النادي',
    navJoin: 'انضم إلينا',
    heroTitle: 'أطلق العنان لخيالك!',
    heroSub: 'انغمس في عوالم لم تعرف وجودها من قبل. نادي القراءة المدرسي هو تذكرتك للمغامرة.',
    heroCTA: 'ابدأ الرحلة الآن',
    bookOfMonth: 'كتاب الشهر المميز',
    latestBooks: 'أحدث الإضافات',
    achievementsTitle: 'إنجازات قرائنا',
    categories: {
      adventure: 'مغامرات',
      fantasy: 'خيال',
      science: 'علوم',
      realStories: 'قصص واقعية'
    },
    footerAbout: 'مركز القراء الصغار للاستكشاف والمشاركة والنمو.',
    footerLinks: 'روابط سريعة',
    footerContact: 'اتصل بنا'
  }
};
