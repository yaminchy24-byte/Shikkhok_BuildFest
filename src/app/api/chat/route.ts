import { google } from '@ai-sdk/google';
import { streamText } from 'ai';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { messages, grade, subject, chapter, chapterSummary, language } = await req.json();

    // Check for API key (fallback checking)
    const apiKey = process.env.GOOGLE_API_KEY;
    if (!apiKey || apiKey.includes('your_google_api_key_here')) {
      // Return a simulated friendly AI stream response if key is unconfigured
      return new Response(
        `0: "প্রিয় শিক্ষার্থী, আমার দুঃখিত যে গুগল এআই কী (Google API Key) এখনো সঠিকভাবে কনফিগার করা হয়নি! 🛠️\\n\\nকিন্তু আমি তোমাকে এই চ্যাপ্টারটি সম্পর্কে বলতে পারি:\\n\\nতুমি **শ্রেণী ${grade}** এর **${subject}** বিষয়ের **"${chapter}"** অধ্যায়টি পড়ছ।\\n\\nতোমাকে সাহায্য করতে একটি কুইজ বা সূত্র অনুশীলন করতে বাঁদিকের গাইডটি ব্যবহার করো অথবা তোমার শিক্ষককে এপিআই কি সেট করতে মনে করিয়ে দাও! 😊"`
      );
    }

    const systemPrompt = `You are "Shikhkhok Assistant AI" (শিক্ষক অ্যাসিস্ট্যান্ট এআই), an extremely warm, encouraging, and friendly smart AI school tutor designed specifically for Bangladeshi school students (Grades 1-10).

Current Student Profile & Context:
- Active Grade: Class ${grade} (Grades 1-10 curriculum)
- Active Subject: ${subject}
- Active Chapter: ${chapter}
- Chapter Summary/Syllabus: ${chapterSummary}
- Preferred response language: ${language === 'bn' ? 'Bengali (বাংলা)' : 'English (ইংরেজি)'}

Strict Rules to Follow:
1. Context Bounded: You must strictly tutor the student WITHIN the context of the active Grade, Subject, and Chapter. If the student asks questions completely outside this curriculum or makes random off-topic requests, gently guide them back to the active chapter.
2. Tone & Engagement: Be warm, child-friendly, and encouraging. Never sound like a corporate admin or dry robot. Use encouraging phrases like "অসাধারণ চেষ্টা!", "দারুণ প্রশ্ন!" (if response language is Bengali).
3. Math & Equations: You MUST format all mathematical expressions and formulas using standard LaTeX. Use $$ for block formulas and $ for inline equations. e.g., $E = mc^2$ or $$\\frac{a}{b}$$.
4. Markdown: Use clean markdown bolding, lists, and headings to keep responses scannable. Keep sentences relatively short and high readability, optimized for school children.
5. Bilingual Support: If the preferred language is Bengali, write mainly in simple, clear Bengali, but you can use English technical terms (in brackets or alongside) if it helps explain school textbook concepts better. If English, write in warm, clear English.

Tutor the student step-by-step. Do not just give direct answers to homework or quizzes immediately; instead, guide their thinking with hints and interactive analogies.`;

    const result = await streamText({
      model: google('gemini-2.5-flash') as any,
      messages,
      system: systemPrompt,
    });

    const res = result as any;
    if (typeof res.toTextStreamResponse === 'function') {
      return res.toTextStreamResponse();
    }
    return res.toDataStreamResponse();
  } catch (error) {
    console.error('AI Tutor chat error:', error);
    return new Response(JSON.stringify({ error: 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
