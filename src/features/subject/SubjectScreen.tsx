import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Search, CheckCircle, PlayCircle, Lightbulb, Compass } from 'lucide-react';
import * as ReactWindow from 'react-window';

const List = ((ReactWindow as any).List || (ReactWindow as any).default?.List) as any;
import { useStore } from '../../store/useStore';
import { getSubjectsForGrade } from '../../utils/mockSyllabus';

interface SubjectScreenProps {
  language: 'bn' | 'en';
  setActiveTab: (tab: 'dashboard' | 'subject' | 'revision' | 'homework' | 'learning') => void;
}

export const SubjectScreen: React.FC<SubjectScreenProps> = ({ language, setActiveTab }) => {
  const { profile, selectedGrade, selectedSubjectId, setSelectedSubjectId, setSelectedChapterId, completedChapters } = useStore();
  const [searchQuery, setSearchQuery] = useState('');

  if (!profile) return null;

  const currentGrade = selectedGrade || profile.grade;
  const subjects = getSubjectsForGrade(currentGrade);
  const activeSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];

  if (!activeSubject) return null;

  const handleBack = () => {
    setSelectedSubjectId(null);
    setActiveTab('dashboard');
  };

  const filteredChapters = activeSubject.chapters.filter(
    (ch: any) =>
      ch.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ch.titleBn.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleChapterSelect = (chId: string) => {
    setSelectedChapterId(chId);
    setActiveTab('learning');
  };

  // Virtualized Chapter list renderer
  const ChapterRow = ({ index, style }: { index: number; style: React.CSSProperties }) => {
    const ch = filteredChapters[index];
    if (!ch) return null;

    const isCompleted = completedChapters.includes(ch.id);

    return (
      <div style={style} className="pr-4 py-2">
        <div
          onClick={() => handleChapterSelect(ch.id)}
          className="rounded-2xl border-2 border-slate-100 bg-white p-4 shadow-sm hover:shadow-md hover:border-slate-200 transition-all cursor-pointer dark:border-slate-800 dark:bg-slate-900 duration-150 flex items-center justify-between"
        >
          <div className="flex items-center space-x-4">
            {/* Status indicator */}
            <div className={`p-2 rounded-xl ${
              isCompleted 
                ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' 
                : 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/20'
            }`}>
              {isCompleted ? <CheckCircle className="w-6 h-6" /> : <PlayCircle className="w-6 h-6" />}
            </div>

            <div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                {language === 'bn' ? `অধ্যায় ${index + 1}` : `Chapter ${index + 1}`}
              </span>
              <h4 className="text-sm font-extrabold text-slate-800 dark:text-white mt-0.5">
                {language === 'bn' ? ch.titleBn : ch.title}
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5 max-w-xl font-medium">
                {language === 'bn' ? ch.summaryBn : ch.summary}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-indigo-600 hover:text-indigo-700 font-extrabold text-xs">
            <span>{language === 'bn' ? 'অধ্যায়ন শুরু' : 'Study Now'}</span>
            <ArrowLeft className="w-4 h-4 rotate-180" />
          </div>
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 max-w-6xl mx-auto p-2"
    >
      {/* Header toolbar */}
      <div className="flex items-center space-x-4">
        <button
          onClick={handleBack}
          className="p-3 rounded-2xl bg-white border-2 border-slate-100 hover:bg-slate-50 transition-all dark:border-slate-800 dark:bg-slate-900 duo-btn-push text-slate-600"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">
            {language === 'bn' ? 'বিষয় পাঠ্যক্রম' : 'Subject Syllabus'}
          </span>
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-white mt-0.5">
            {language === 'bn' ? activeSubject.nameBn : activeSubject.name}
          </h2>
        </div>
      </div>

      {/* Grid: Search and Overview progress */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Subject Summary Card */}
        <div className="md:col-span-1 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block">
            {language === 'bn' ? 'অধ্যয়ন অগ্রগতি' : 'Study Completion'}
          </span>
          
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 flex items-center justify-center font-extrabold text-xl">
              {activeSubject.name.charAt(0)}
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-800 dark:text-white">
                {language === 'bn' ? activeSubject.nameBn : activeSubject.name}
              </h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-bold mt-0.5">
                Grade {currentGrade} Syllabus
              </p>
            </div>
          </div>

          <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-400">{language === 'bn' ? 'মোট সম্পন্ন' : 'Syllabus Covered'}</span>
              <span className="text-indigo-600 dark:text-indigo-400">{activeSubject.progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-300"
                style={{ width: `${activeSubject.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Search & AI Recommendations Bar */}
        <div className="md:col-span-2 rounded-2xl border-2 border-slate-100 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block">
              {language === 'bn' ? 'স্মার্ট অনুসন্ধান' : 'Filter Chapters'}
            </span>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder={language === 'bn' ? 'অধ্যায়ের নাম দিয়ে অনুসন্ধান করুন...' : 'Search for chapter title...'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-slate-100 dark:border-slate-800 font-bold focus:border-indigo-500 focus:outline-none dark:bg-slate-800 dark:text-white transition-colors text-sm"
              />
            </div>
          </div>

          {/* AI Advisor Panel */}
          <div className="flex items-start space-x-3 p-3 rounded-xl bg-amber-50/20 border border-amber-100/50 dark:border-amber-950/20">
            <Lightbulb className="w-5 h-5 text-amber-500 fill-current mt-0.5 flex-shrink-0 animate-pulse-slow" />
            <div className="leading-relaxed">
              <p className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
                {language === 'bn' ? 'স্মার্ট টিউটর সাজেশন:' : 'Smart Recommendations:'}
              </p>
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'bn'
                  ? `আমরা সুপারিশ করছি অধ্যায় "${activeSubject.chapters[0]?.titleBn || 'ভগ্নাংশ'}" সম্পন্ন করার জন্য। কুইজগুলোতে ভালো ফলাফল করতে কড়া নজর রাখো!`
                  : `Start studying "${activeSubject.chapters[0]?.title || 'Fractions'}" now. Finish the concept cards and unlock your Math Badge!`}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chapters Title & List */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center space-x-2">
          <Compass className="w-5 h-5 text-indigo-500" />
          <h3 className="text-lg font-extrabold text-slate-800 dark:text-white">
            {language === 'bn' ? 'অধ্যায়সমূহের তালিকা' : 'Syllabus Chapter List'}
          </h3>
        </div>

        {filteredChapters.length > 0 ? (
          /* List Virtualization */
          <div className="w-full">
            <List
              style={{ height: 380, width: '100%' }}
              rowCount={filteredChapters.length}
              rowHeight={100}
              rowComponent={ChapterRow}
              rowProps={{}}
            />
          </div>
        ) : (
          <div className="text-center p-12 bg-white rounded-3xl border-2 border-slate-100 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-bold text-slate-400">
              {language === 'bn' ? 'কোনো অধ্যায় খুঁজে পাওয়া যায়নি।' : 'No chapters matching your search query.'}
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};
