
import { GoogleGenAI } from "@google/genai";

export async function getBookInsight(bookTitle: string, language: 'ar' | 'en') {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const prompt = language === 'en' 
    ? `Give a 3-sentence exciting summary for students about a book titled "${bookTitle}". Make it sound youthful and fun.` 
    : `أعطِ ملخصاً مشوقاً من 3 جمل للطلاب حول كتاب بعنوان "${bookTitle}". اجعل الأسلوب شبابياً وممتعاً.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
}
