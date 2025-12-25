
import React from 'react';
import { Book } from '../types';

interface Props {
  book: Book;
  lang: 'ar' | 'en';
}

export const BookCard: React.FC<Props> = ({ book, lang }) => {
  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-b-8 border-brand-purple">
      <div className="relative aspect-[2/3] overflow-hidden">
        <img 
          src={book.cover} 
          alt={book.title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-brand-yellow text-xs font-bold px-3 py-1 rounded-full shadow-md">
          ⭐ {book.rating}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-800 mb-1 truncate">{book.title}</h3>
        <p className="text-sm text-brand-purple font-medium mb-3">{book.author}</p>
        <p className="text-gray-600 text-sm line-clamp-2 mb-4 h-10">
          {book.summary}
        </p>
        <button className="w-full py-2 bg-brand-teal text-white font-bold rounded-xl hover:bg-brand-purple transition-colors">
          {lang === 'en' ? 'Read More' : 'اقرأ المزيد'}
        </button>
      </div>
    </div>
  );
};
