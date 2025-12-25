
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import { Language, Book, Achievement, ClubEvent } from './types';
import { BOOKS, ACHIEVEMENTS, EVENTS, TRANSLATIONS } from './constants';
import { LanguageToggle } from './components/LanguageToggle';
import { BookCard } from './components/BookCard';
import { getBookInsight } from './services/geminiService';

// --- Sub-Components ---

const Navbar: React.FC<{ lang: Language, setLang: (l: Language) => void }> = ({ lang, setLang }) => {
  const t = TRANSLATIONS[lang];
  return (
    <nav className="fixed top-0 w-full z-50 glass px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-purple rounded-xl flex items-center justify-center text-2xl animate-bounce">📚</div>
          <span className="text-2xl font-extrabold bg-gradient-to-r from-brand-purple to-brand-pink bg-clip-text text-transparent hidden sm:block">
            {lang === 'en' ? 'ReadClub' : 'نادي القراءة'}
          </span>
        </Link>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-6 font-bold text-gray-700">
            <Link to="/" className="hover:text-brand-purple transition-colors">{t.navHome}</Link>
            <Link to="/library" className="hover:text-brand-purple transition-colors">{t.navLibrary}</Link>
            <Link to="/about" className="hover:text-brand-purple transition-colors">{t.navAbout}</Link>
          </div>
          <LanguageToggle current={lang} onToggle={setLang} />
        </div>
      </div>
    </nav>
  );
};

const Footer: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-2xl font-bold mb-4 text-brand-yellow">ReadClub 📖</h3>
          <p className="text-gray-400 leading-relaxed">{t.footerAbout}</p>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-4">{t.footerLinks}</h4>
          <ul className="space-y-2 text-gray-400">
            <li><Link to="/library" className="hover:text-brand-yellow">{t.navLibrary}</Link></li>
            <li><Link to="/about" className="hover:text-brand-yellow">{t.navAbout}</Link></li>
            <li><Link to="/join" className="hover:text-brand-yellow">{t.navJoin}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-lg font-bold mb-4">{t.footerContact}</h4>
          <p className="text-gray-400">Email: hello@readclub.school</p>
          <div className="flex gap-4 mt-4">
            <div className="w-10 h-10 bg-brand-purple rounded-full flex items-center justify-center cursor-pointer hover:bg-brand-pink">IG</div>
            <div className="w-10 h-10 bg-brand-indigo rounded-full flex items-center justify-center cursor-pointer hover:bg-brand-pink">TW</div>
          </div>
        </div>
      </div>
      <div className="text-center mt-16 text-gray-500 text-sm border-t border-gray-800 pt-8">
        © {new Date().getFullYear()} School Read Club. Made with ❤️ for readers.
      </div>
    </footer>
  );
};

const Home: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const featured = BOOKS[0];
  const [insight, setInsight] = useState<string | null>(null);

  useEffect(() => {
    // Generate an AI insight for the featured book
    const fetchInsight = async () => {
      const result = await getBookInsight(featured.title, lang);
      setInsight(result);
    };
    fetchInsight();
  }, [lang]);

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-brand-purple/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-brand-teal/20 rounded-full blur-3xl animate-pulse"></div>
        
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center md:text-start">
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              {t.heroTitle}
              <span className="block text-brand-purple mt-2">✨ 📚 🚀</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-xl mx-auto md:mx-0">
              {t.heroSub}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <Link to="/library" className="px-8 py-4 bg-brand-purple text-white text-lg font-bold rounded-2xl shadow-xl hover:bg-brand-pink transition-all transform hover:scale-105 active:scale-95 text-center">
                {t.heroCTA}
              </Link>
              <Link to="/about" className="px-8 py-4 bg-white text-brand-purple text-lg font-bold rounded-2xl shadow-lg border-2 border-brand-purple/20 hover:border-brand-purple transition-all text-center">
                {lang === 'en' ? 'Learn More' : 'اعرف المزيد'}
              </Link>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="relative z-10 animate-float">
              <img 
                src="https://picsum.photos/seed/reading-youth/800/800" 
                alt="Reading Youth" 
                className="rounded-[40px] shadow-2xl border-8 border-white"
              />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center text-3xl shadow-lg z-20 rotate-12">📖</div>
          </div>
        </div>
      </section>

      {/* Book of the Month */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-extrabold mb-10 text-center md:text-start flex items-center gap-3">
            <span className="text-4xl">🏆</span> {t.bookOfMonth}
          </h2>
          <div className="bg-gradient-to-br from-brand-indigo to-brand-purple rounded-[40px] p-8 md:p-12 text-white shadow-2xl flex flex-col md:flex-row gap-10 items-center overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="w-64 flex-shrink-0 shadow-2xl transform hover:rotate-3 transition-transform">
              <img src={featured.cover} alt={featured.title} className="rounded-2xl border-4 border-white/20" />
            </div>
            <div className="space-y-6 z-10">
              <div>
                <span className="bg-brand-yellow text-gray-900 px-4 py-1 rounded-full text-sm font-black uppercase tracking-widest">Featured Choice</span>
                <h3 className="text-4xl font-bold mt-4">{featured.title}</h3>
                <p className="text-xl opacity-90">{featured.author}</p>
              </div>
              <div className="bg-white/10 p-6 rounded-3xl backdrop-blur-sm border border-white/10">
                <p className="text-lg italic">
                  {insight || featured.summary}
                </p>
                {insight && <p className="mt-4 text-sm font-bold opacity-70 flex items-center gap-2">✨ Powered by AI Librarian</p>}
              </div>
              <button className="px-8 py-3 bg-white text-brand-purple font-bold rounded-xl shadow-lg hover:bg-brand-yellow hover:text-gray-900 transition-all">
                {lang === 'en' ? 'Borrow Now' : 'استعر الآن'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Books */}
      <section className="px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <h2 className="text-3xl font-extrabold flex items-center gap-3">
              <span className="text-4xl">🌈</span> {t.latestBooks}
            </h2>
            <Link to="/library" className="text-brand-purple font-bold hover:underline underline-offset-4">
              {lang === 'en' ? 'View Library →' : 'مشاهدة المكتبة ←'}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BOOKS.slice(1, 5).map(book => (
              <BookCard key={book.id} book={book} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="px-6 py-20 bg-brand-yellow/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-extrabold text-center mb-12">{t.achievementsTitle}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map(ach => (
              <div key={ach.id} className={`${ach.color} p-8 rounded-[32px] text-white text-center shadow-xl transform hover:scale-105 transition-all`}>
                <div className="text-5xl mb-4">{ach.icon}</div>
                <div className="text-4xl font-black mb-1">{ach.value}+</div>
                <div className="text-sm font-bold opacity-80 uppercase tracking-widest">
                  {lang === 'en' ? ach.title : (ach.title === 'Books Read' ? 'كتاب مقروء' : ach.title === 'Active Members' ? 'عضو نشط' : ach.title === 'Workshops' ? 'ورشة عمل' : 'تقييم')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const LibraryPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<string>('all');
  
  const filteredBooks = filter === 'all' 
    ? BOOKS 
    : BOOKS.filter(b => b.category === filter);

  const cats = [
    { id: 'all', label: lang === 'en' ? 'All' : 'الكل', icon: '🌟' },
    { id: 'adventure', label: t.categories.adventure, icon: '⛺' },
    { id: 'fantasy', label: t.categories.fantasy, icon: '🪄' },
    { id: 'science', label: t.categories.science, icon: '🧬' },
  ];

  return (
    <div className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-5xl font-extrabold">{t.navLibrary} 🔍</h1>
        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
          {lang === 'en' 
            ? 'Explore our curated collection of amazing stories and fascinating facts.' 
            : 'استكشف مجموعتنا المنسقة من القصص المذهلة والحقائق الرائعة.'}
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        {cats.map(cat => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-6 py-3 rounded-2xl font-bold flex items-center gap-3 transition-all transform active:scale-95 shadow-md ${
              filter === cat.id 
                ? 'bg-brand-purple text-white scale-105' 
                : 'bg-white text-gray-700 hover:bg-brand-purple/10'
            }`}
          >
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredBooks.map(book => (
          <BookCard key={book.id} book={book} lang={lang} />
        ))}
      </div>
    </div>
  );
};

const AboutPage: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  return (
    <div className="pt-32 pb-20 px-6 max-w-4xl mx-auto space-y-20">
      <section className="text-center space-y-6">
        <h1 className="text-5xl font-extrabold text-brand-purple">💡 {lang === 'en' ? 'Our Story' : 'قصتنا'}</h1>
        <div className="bg-white p-10 rounded-[40px] shadow-xl border-l-8 border-brand-yellow leading-relaxed text-xl text-gray-700">
          {lang === 'en' ? (
            <p>Started in 2021, the School Read Club was founded by a group of bookworms who believed that reading is a superpower. We want to turn every student into a hero of their own story by providing a space to share, discuss, and discover the magic of books.</p>
          ) : (
            <p>بدأ نادي القراءة المدرسي في عام 2021 على يد مجموعة من عشاق الكتب الذين آمنوا بأن القراءة قوة خارقة. نريد تحويل كل طالب إلى بطل في قصته الخاصة من خلال توفير مساحة للمشاركة والمناقشة واكتشاف سحر الكتب.</p>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-extrabold mb-8 flex items-center gap-3">
          <span className="text-4xl">📅</span> {lang === 'en' ? 'Event Schedule' : 'جدول الفعاليات'}
        </h2>
        <div className="space-y-4">
          {EVENTS.map(event => (
            <div key={event.id} className="bg-white p-6 rounded-3xl shadow-lg border-2 border-transparent hover:border-brand-teal transition-all flex items-center justify-between group">
              <div className="flex gap-6 items-center">
                <div className="w-16 h-16 bg-brand-teal/10 rounded-2xl flex flex-col items-center justify-center text-brand-teal font-black group-hover:bg-brand-teal group-hover:text-white transition-colors">
                  <span className="text-xs">{event.date.split('-')[1]}</span>
                  <span className="text-xl">{event.date.split('-')[2]}</span>
                </div>
                <div>
                  <h4 className="font-extrabold text-lg text-gray-800">{event.title}</h4>
                  <p className="text-gray-500">{event.description}</p>
                </div>
              </div>
              <div className={`px-4 py-1 rounded-full text-xs font-bold uppercase tracking-tighter ${
                event.type === 'workshop' ? 'bg-purple-100 text-purple-700' :
                event.type === 'meeting' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'
              }`}>
                {event.type}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-brand-purple rounded-[40px] p-12 text-center text-white space-y-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="grid grid-cols-6 gap-4">
            {[...Array(24)].map((_, i) => <div key={i} className="text-4xl">📖</div>)}
          </div>
        </div>
        <h2 className="text-4xl font-black">{lang === 'en' ? 'Ready to Join?' : 'هل أنت مستعد للانضمام؟'}</h2>
        <p className="text-xl opacity-90">{lang === 'en' ? 'Be part of the most vibrant club in school. New worlds are waiting for you!' : 'كن جزءاً من أكثر نادي نشاطاً في المدرسة. عوالم جديدة بانتظارك!'}</p>
        <button className="px-10 py-4 bg-brand-yellow text-gray-900 text-xl font-black rounded-2xl shadow-2xl hover:bg-white transition-all transform hover:scale-105 active:scale-95">
          {t.navJoin}
        </button>
      </section>
    </div>
  );
};

// --- Root App ---

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <HashRouter>
      <div className={`min-h-screen transition-all duration-500 ${lang === 'ar' ? 'rtl font-tajawal' : 'font-fredoka'}`}>
        <Navbar lang={lang} setLang={setLang} />
        
        <main className="min-h-[70vh]">
          <Routes>
            <Route path="/" element={<Home lang={lang} />} />
            <Route path="/library" element={<LibraryPage lang={lang} />} />
            <Route path="/about" element={<AboutPage lang={lang} />} />
            <Route path="/join" element={<AboutPage lang={lang} />} />
          </Routes>
        </main>

        <Footer lang={lang} />
      </div>
    </HashRouter>
  );
};

export default App;
