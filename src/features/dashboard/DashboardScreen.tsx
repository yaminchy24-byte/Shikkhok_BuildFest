import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen, Clock, Lightbulb, Compass, Award } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useStore } from '../../store/useStore';
import { StreakCard } from '../../components/StreakCard';
import { AchievementBadge } from '../../components/AchievementBadge';
import { getSubjectsForGrade } from '../../utils/mockSyllabus';

interface DashboardScreenProps {
  language: 'bn' | 'en';
  setActiveTab: (tab: 'dashboard' | 'subject' | 'revision' | 'homework' | 'learning') => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({ language, setActiveTab }) => {
  const { profile, selectedGrade, completedChapters, studyActivities, badges, setSelectedSubjectId } = useStore();

  if (!profile) return null;

  const currentGrade = selectedGrade || profile.grade;
  const subjects = getSubjectsForGrade(currentGrade);

  // Motivational messages
  const welcomeText = language === 'bn' 
    ? `স্বাগতম, ${profile.name}! 👋` 
    : `Welcome back, ${profile.name}! 👋`;
  
  const motivationQuote = language === 'bn'
    ? 'আজকে নতুন কী শিখতে চাও? তোমার সিলেবাসের গুরুত্বপূর্ণ অধ্যায়গুলো ঝালিয়ে নাও!'
    : "What would you like to master today? Let's check out your personalized dashboard!";

  // Mock study activity data if empty
  const defaultChartData = [
    { date: 'Mon', minutes: 15, mcqsSolved: 3 },
    { date: 'Tue', minutes: 30, mcqsSolved: 8 },
    { date: 'Wed', minutes: 20, mcqsSolved: 5 },
    { date: 'Thu', minutes: 45, mcqsSolved: 12 },
    { date: 'Fri', minutes: 10, mcqsSolved: 2 },
    { date: 'Sat', minutes: 35, mcqsSolved: 10 },
    { date: 'Sun', minutes: 25, mcqsSolved: 6 },
  ];

  const chartData = studyActivities.length > 0
    ? studyActivities.map((a) => {
        // Format date string for displaying (e.g. YYYY-MM-DD -> DD MMM)
        const dateObj = new Date(a.date);
        const label = dateObj.toLocaleDateString(language === 'bn' ? 'bn-BD' : 'en-US', { day: 'numeric', month: 'short' });
        return {
          date: label,
          minutes: a.minutes,
          mcqsSolved: a.mcqsSolved,
        };
      })
    : defaultChartData;

  const handleSubjectClick = (subId: string) => {
    setSelectedSubjectId(subId);
    setActiveTab('subject');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 max-w-6xl mx-auto p-2"
    >
      {/* Top Banner section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 text-white p-6 lg:p-8 shadow-md">
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-xl">
            <span className="bg-white/15 text-indigo-100 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider border border-white/5">
              Grade {currentGrade} Syllabus
            </span>
            <h2 className="text-2xl lg:text-3xl font-extrabold mt-3">{welcomeText}</h2>
            <p className="text-sm text-indigo-100/90 font-medium leading-relaxed mt-2">{motivationQuote}</p>
          </div>

          <button
            onClick={() => setActiveTab('subject')}
            className="self-start md:self-center flex items-center space-x-2 bg-white text-indigo-600 hover:bg-indigo-50 px-5 py-3 rounded-2xl font-extrabold text-sm shadow-md transition-all duo-btn-push"
          >
            <span>{language === 'bn' ? 'পড়াশোনা শুরু করো' : 'Start Learning'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Grid: Streak and Continue Learning */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <StreakCard language={language} />
        </div>

        {/* Continue Learning card */}
        <div className="md:col-span-2 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between">
          <div>
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block mb-1">
              {language === 'bn' ? 'অধ্যয়ন চালিয়ে যান' : 'Continue Learning'}
            </span>
            <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
              {subjects[0]?.chapters[0]?.titleBn || 'গণিত'}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
              {language === 'bn' 
                ? 'তোমার শেষ সেশন থেকে পড়া পুনরায় চালু করো এবং এআই শিক্ষকের সাথে চ্যাট করো।' 
                : 'Resume your study from your last active chapter and clear your doubts with the AI tutor.'}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800 pt-3 mt-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-slate-400" />
              <span className="text-xs font-bold text-slate-600 dark:text-slate-300">
                {language === 'bn' ? 'অধ্যায় ১: ভগ্নাংশ ও দশমিক' : 'Chapter 1: Fractions and Decimals'}
              </span>
            </div>

            <button
              onClick={() => {
                setSelectedSubjectId(subjects[0]?.id || 'math-5');
                setActiveTab('subject');
              }}
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center space-x-1"
            >
              <span>{language === 'bn' ? 'চলুন শুরু করি' : 'Resume Now'}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Subjects List */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2">
          <Compass className="w-5 h-5 text-indigo-500" />
          <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
            {language === 'bn' ? 'তোমার পাঠ্যক্রমের বিষয়সমূহ' : 'Your Subject Syllabus'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjects.map((sub) => (
            <div
              key={sub.id}
              onClick={() => handleSubjectClick(sub.id)}
              className="rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm hover:shadow-md hover:border-slate-200 transition-all cursor-pointer dark:border-slate-800 dark:bg-slate-900 duration-200 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start">
                  <div className={`p-3 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400 font-extrabold`}>
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-extrabold bg-slate-100 dark:bg-slate-800 text-slate-500 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {sub.chapters.length} {language === 'bn' ? 'অধ্যায়' : 'Chapters'}
                  </span>
                </div>

                <h4 className="text-base font-extrabold text-slate-800 dark:text-white mt-4">
                  {language === 'bn' ? sub.nameBn : sub.name}
                </h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-semibold">
                  {language === 'bn' ? `জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড` : `National Curriculum Board Syllabus`}
                </p>
              </div>

              {/* Progress Slider */}
              <div className="mt-5 space-y-1.5">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-slate-400">{language === 'bn' ? 'সম্পন্ন' : 'Completed'}</span>
                  <span className="text-indigo-600 dark:text-indigo-400">{sub.progress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                    style={{ width: `${sub.progress}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Grid: Analytics and Achievements */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recharts Analytics Panel */}
        <div className="lg:col-span-8 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-indigo-500 animate-pulse-slow" />
              <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
                {language === 'bn' ? 'পড়াশোনার সময় ও কার্যকারিতা' : 'Study Time & Analytics'}
              </h3>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {language === 'bn' ? 'বিগত ৭ দিন' : 'Last 7 Days'}
            </span>
          </div>

          <div className="h-60 w-full text-xs font-bold font-sans">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} fontStyle="bold" />
                <YAxis stroke="#94a3b8" fontSize={10} fontStyle="bold" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    borderRadius: '12px',
                    borderColor: '#e2e8f0',
                    fontSize: '11px',
                    fontWeight: 'bold',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="minutes"
                  name={language === 'bn' ? 'মিনিট পড়াশোনা' : 'Study Minutes'}
                  stroke="#6366f1"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorMinutes)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Suggestions & Achievements side panel */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* AI Suggestions Card */}
          <div className="rounded-2xl border-2 border-amber-100 bg-amber-50/20 p-5 shadow-sm dark:border-amber-950/20 space-y-3">
            <div className="flex items-center space-x-2 text-amber-600 dark:text-amber-400">
              <Lightbulb className="w-5 h-5 fill-current" />
              <h4 className="font-extrabold text-sm">{language === 'bn' ? 'এআই পরামর্শ (Smart Tips)' : 'AI Tutor Suggestions'}</h4>
            </div>
            <p className="text-xs font-semibold leading-relaxed text-slate-600 dark:text-slate-300">
              {language === 'bn'
                ? '“গণিত ভগ্নাংশের ২য় এমসিকিউ-তে ভুল উত্তর এসেছিল। চ্যাপ্টারের ধারণাপত্র পড়ে টিউটরের সাথে বোঝাপড়া করো।”'
                : '“You answered the 2nd MCQ in fractions incorrectly. Take a quick look at the visual concept card to review!”'}
            </p>
          </div>

          {/* Achievement Badges widget */}
          <div className="rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4 flex-1">
            <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Award className="w-5 h-5 text-indigo-500" />
              <h4 className="font-extrabold text-sm text-slate-800 dark:text-white">
                {language === 'bn' ? 'অর্জিত মেডেলসমূহ' : 'My Achievement Badges'}
              </h4>
            </div>

            <div className="grid grid-cols-3 gap-2 overflow-y-auto max-h-48">
              {badges.map((bId) => (
                <AchievementBadge key={bId} badgeId={bId} size="sm" language={language} />
              ))}
              {/* Show locked badges for exploration */}
              {Object.keys(badges.includes('streak-legend') ? {} : { 'streak-legend': true }).map((bId) => (
                <AchievementBadge key={bId} badgeId={bId} size="sm" locked language={language} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
