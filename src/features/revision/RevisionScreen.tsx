import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, CheckCircle2, AlertTriangle, ArrowRight, BookOpen, GraduationCap, Award } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { getSubjectsForGrade } from '../../utils/mockSyllabus';

interface RevisionScreenProps {
  language: 'bn' | 'en';
  setActiveTab: (tab: 'dashboard' | 'subject' | 'revision' | 'homework' | 'learning') => void;
}

export const RevisionScreen: React.FC<RevisionScreenProps> = ({ language, setActiveTab }) => {
  const { profile, selectedGrade, revisionTimeline, savedQuestions } = useStore();

  if (!profile) return null;

  const currentGrade = selectedGrade || profile.grade;
  const subjects = getSubjectsForGrade(currentGrade);

  // Heatmap helper for the past 4 weeks (28 cells)
  const heatmapDays = Array.from({ length: 28 }, (_, i) => {
    // Randomize activity levels for display
    const levels = [0, 1, 2, 3];
    const level = i === 27 || i === 25 || i === 20 || i === 19 || i === 14 || i === 12 || i === 6 
      ? 3 
      : i % 3 === 0 
        ? 1 
        : i % 5 === 0 
          ? 2 
          : 0;
    return { dayIdx: i, level };
  });

  // Mock timeline entries if none exists
  const mockTimeline = [
    {
      date: '2026-05-25',
      topics: [
        { subjectName: 'Mathematics', chapterName: 'Fractions and Decimals', chapterId: 'fractions' },
        { subjectName: 'Science', chapterName: 'Photosynthesis and Plants', chapterId: 'photosynthesis' }
      ],
      summary: 'Focused on proper fractions addition and stomata role during daylight photosynthesis reactions.',
      summaryBn: 'প্রকৃত ভগ্নাংশের যোগ এবং দিনের বেলা সালোকসংশ্লেষণ বিক্রিয়ায় পত্ররন্ধ্রের ভূমিকা নিয়ে পড়াশোনা করেছ।',
      completed: true,
    },
    {
      date: '2026-05-24',
      topics: [
        { subjectName: 'Mathematics', chapterName: 'Multiples and Factors (LCM & GCD)', chapterId: 'lcm-gcd' }
      ],
      summary: 'Practiced prime factorization list to determine Lowest Common Multiples (LCM).',
      summaryBn: 'লঘিষ্ঠ সাধারণ গুণিতক (লসাগু) নির্ণয় করতে মৌলিক উৎপাদকে বিশ্লেষণ অনুশীলন করেছ।',
      completed: true,
    }
  ];

  const timelineEntries = revisionTimeline.length > 0 ? revisionTimeline : mockTimeline;

  // Weak topic helper based on profile grade
  const weakTopics = language === 'bn'
    ? [
        { subject: 'গণিত', concept: 'ভগ্নাংশের যোগ-বিয়োগ', recommendation: 'এআই শিক্ষককে "লঘিষ্ঠ সমহর কীভাবে বের করব?" জিজ্ঞেস করো।' },
        { subject: 'বিজ্ঞান', concept: 'আলোক বিক্রিয়া প্রভাবক', recommendation: 'সালোকসংশ্লেষণ অধ্যায়ের সচিত্র ধারণাপত্র ২ পুনরায় রিভিশন দাও।' }
      ]
    : [
        { subject: 'Mathematics', concept: 'Fraction Subtraction', recommendation: 'Ask AI Tutor: "Explain fractions common denominators with examples."' },
        { subject: 'Science', concept: 'Dark Reactions', recommendation: 'Review Photosynthesis Concept Card 2 in your learning panel.' }
      ];

  const handleResumeChapter = (chapterId: string, subjectId: string) => {
    // Trigger progress update and navigate to chapter workspace
    setActiveTab('learning');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 max-w-6xl mx-auto p-2"
    >
      {/* Title */}
      <div className="flex items-center space-x-3">
        <Clock className="w-6 h-6 text-indigo-500 animate-pulse-slow" />
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
            {language === 'bn' ? 'অধ্যয়ন ইতিহাস ও রিভিশন' : 'Study History & Revision'}
          </span>
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-white mt-0.5">
            {language === 'bn' ? 'দৈনিক রিভিশন পোর্টাল' : 'Daily Revision Dashboard'}
          </h2>
        </div>
      </div>

      {/* Grid: Heatmap & Weak Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Heatmap Widget */}
        <div className="lg:col-span-7 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <h3 className="text-sm font-extrabold text-slate-800 dark:text-white">
                {language === 'bn' ? 'অধ্যয়ন ধারাবাহিকতা গ্রিড (Activity Heatmap)' : 'Interactive Study Heatmap'}
              </h3>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {language === 'bn' ? 'বিগত ৪ সপ্তাহ' : 'Last 4 Weeks'}
            </span>
          </div>

          {/* Grid Layout */}
          <div className="flex flex-col items-center justify-center p-3">
            <div className="grid grid-cols-7 gap-2.5">
              {heatmapDays.map((cell) => {
                let cellColor = 'bg-slate-100 dark:bg-slate-800'; // level 0
                if (cell.level === 1) cellColor = 'bg-indigo-200 dark:bg-indigo-950/40';
                if (cell.level === 2) cellColor = 'bg-indigo-400 dark:bg-indigo-800/60';
                if (cell.level === 3) cellColor = 'bg-indigo-600';

                return (
                  <div
                    key={cell.dayIdx}
                    className={`w-6 h-6 rounded-lg transition-transform duration-200 hover:scale-115 cursor-pointer ${cellColor}`}
                    title={`Day ${cell.dayIdx + 1}: Level ${cell.level}`}
                  />
                );
              })}
            </div>
            
            {/* Heatmap Legend */}
            <div className="flex items-center space-x-2 mt-4 text-[10px] font-bold text-slate-400">
              <span>{language === 'bn' ? 'কম পড়াশোনা' : 'Less Active'}</span>
              <div className="w-3 h-3 rounded bg-slate-100 dark:bg-slate-800" />
              <div className="w-3 h-3 rounded bg-indigo-200" />
              <div className="w-3 h-3 rounded bg-indigo-400" />
              <div className="w-3 h-3 rounded bg-indigo-600" />
              <span>{language === 'bn' ? 'বেশি পড়াশোনা' : 'More Active'}</span>
            </div>
          </div>
        </div>

        {/* Mistake highlights / Weak topics widget */}
        <div className="lg:col-span-5 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <AlertTriangle className="w-5 h-5 text-amber-500 animate-bounce" />
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-white">
              {language === 'bn' ? 'দুর্বল টপিক ও এআই অ্যাকশন' : 'Weak Topics & AI Insights'}
            </h3>
          </div>

          <div className="space-y-3.5 overflow-y-auto max-h-52 pr-1">
            {weakTopics.map((topic, idx) => (
              <div
                key={idx}
                className="p-3 bg-red-50/40 border border-red-100 dark:bg-red-950/10 dark:border-red-950/20 rounded-xl space-y-1.5"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-extrabold bg-red-100 text-red-700 px-2 py-0.5 rounded-full uppercase tracking-wider">
                    {topic.subject} • {topic.concept}
                  </span>
                </div>
                <p className="text-[11px] font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
                  💡 {topic.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid: Study timeline entries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Timeline lists */}
        <div className="lg:col-span-8 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <GraduationCap className="w-5 h-5 text-indigo-500" />
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-white">
              {language === 'bn' ? 'দিনভিত্তিক পড়ার ইতিহাস' : 'Day-by-Day Study History'}
            </h3>
          </div>

          <div className="relative border-l-2 border-indigo-100 dark:border-indigo-900/60 ml-4 pl-6 space-y-6 py-2">
            {timelineEntries.map((day, idx) => {
              // Convert date string for display
              const dateObj = new Date(day.date);
              const dateStr = dateObj.toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US', {
                weekday: 'long',
                day: 'numeric',
                month: 'short',
              });

              return (
                <div key={idx} className="relative group">
                  {/* Timeline dot marker */}
                  <div className="absolute left-[-31px] top-1.5 bg-indigo-500 rounded-full border-4 border-white dark:border-slate-900 w-4.5 h-4.5 flex items-center justify-center text-white" />

                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold text-slate-400 block tracking-wider uppercase">
                      {dateStr}
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      {day.topics.map((t, tIdx) => (
                        <span
                          key={tIdx}
                          className="bg-indigo-50 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300 border border-indigo-100/40 dark:border-indigo-900/10 text-[9px] font-extrabold px-2.5 py-1 rounded-full flex items-center"
                        >
                          <BookOpen className="w-3 h-3 mr-1 flex-shrink-0" />
                          {t.chapterName}
                        </span>
                      ))}
                    </div>

                    <p className="text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-300 bg-slate-50/50 dark:bg-slate-950/20 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                      📝 {language === 'bn' ? day.summaryBn : day.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Previous Saved Quiz Questions */}
        <div className="lg:col-span-4 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center space-x-2 pb-3 border-b border-slate-100 dark:border-slate-800">
            <Award className="w-5 h-5 text-indigo-500" />
            <h3 className="text-sm font-extrabold text-slate-800 dark:text-white">
              {language === 'bn' ? 'সংরক্ষিত প্রশ্ন ব্যাংক' : 'Revision Question Bank'}
            </h3>
          </div>

          {savedQuestions.length > 0 ? (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {savedQuestions.map((q) => (
                <div
                  key={q.id}
                  className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl text-xs font-bold leading-normal relative group"
                >
                  <p className="text-slate-700 dark:text-slate-200">{q.question}</p>
                  <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[9px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md uppercase font-extrabold">
                      {language === 'bn' ? 'উত্তর:' : 'Ans:'} {q.answer}
                    </span>
                    <button
                      onClick={() => handleResumeChapter(q.chapterId, 'math-5')}
                      className="text-[9px] font-extrabold text-indigo-600 hover:text-indigo-700 flex items-center space-x-0.5"
                    >
                      <span>{language === 'bn' ? 'অধ্যায় পড়ুন' : 'Study'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xs font-bold text-slate-400">
                {language === 'bn'
                  ? 'কুইজে ভুল উত্তর বা গুরুত্বপূর্ণ প্রশ্নগুলো স্টার মার্ক করে এখানে রিভিশন দিন!'
                  : 'Bookmark tricky MCQ questions during quizzes to review them here dynamically!'}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
