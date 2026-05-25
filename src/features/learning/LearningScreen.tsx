import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, BookOpen, CheckCircle, Clock, Lightbulb, Bookmark, HelpCircle, Save, Check, X, Award } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useStore } from '../../store/useStore';
import { getSubjectsForGrade } from '../../utils/mockSyllabus';
import { MarkdownRenderer } from '../../components/MarkdownRenderer';

interface LearningScreenProps {
  language: 'bn' | 'en';
  setActiveTab: (tab: 'dashboard' | 'subject' | 'revision' | 'homework' | 'learning') => void;
  openChatTab: () => void;
}

export const LearningScreen: React.FC<LearningScreenProps> = ({ language, setActiveTab, openChatTab }) => {
  const {
    profile,
    selectedGrade,
    selectedSubjectId,
    selectedChapterId,
    setSelectedChapterId,
    completedChapters,
    completeChapter,
    completedLessons,
    toggleLessonCompleted,
    notes,
    saveNote,
    savedQuestions,
    saveQuestion,
    removeQuestion,
    bookmarkedTopics,
    toggleBookmarkTopic,
    logStudyTime,
  } = useStore();

  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: string]: number }>({});
  const [showExplanation, setShowExplanation] = useState<{ [qId: string]: boolean }>({});
  const [localNote, setLocalNote] = useState('');
  const [isSavedVisual, setIsSavedVisual] = useState(false);

  // Time tracker for log study time
  useEffect(() => {
    const startTime = Date.now();
    return () => {
      const elapsedMinutes = Math.round((Date.now() - startTime) / 60000);
      if (elapsedMinutes > 0) {
        logStudyTime(elapsedMinutes, 0);
      }
    };
  }, []);

  if (!profile) return null;

  const currentGrade = selectedGrade || profile.grade;
  const subjects = getSubjectsForGrade(currentGrade);
  const activeSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const activeChapter = activeSubject?.chapters.find((ch: any) => ch.id === selectedChapterId) || activeSubject?.chapters[0];

  useEffect(() => {
    if (activeChapter) {
      setActiveLessonId(activeChapter.conceptCards[0]?.id || '');
      setLocalNote(notes[activeChapter.id] || '');
      setSelectedAnswers({});
      setShowExplanation({});
    }
  }, [selectedChapterId, activeChapter?.id]);

  if (!activeSubject || !activeChapter) {
    return (
      <div className="text-center p-12 bg-white rounded-3xl border-2 border-slate-100">
        <p className="text-sm font-bold text-slate-400">
          {language === 'bn' ? 'অধ্যায় পাওয়া যায়নি।' : 'Chapter details not loaded.'}
        </p>
      </div>
    );
  }

  const handleBack = () => {
    setSelectedChapterId(null);
    setActiveTab('subject');
  };

  const handleSaveNote = () => {
    saveNote(activeChapter.id, localNote);
    setIsSavedVisual(true);
    setTimeout(() => setIsSavedVisual(false), 2000);
  };

  const handleOptionClick = (qId: string, optIdx: number, correctIdx: number) => {
    if (selectedAnswers[qId] !== undefined) return; // Answer already selected
    
    setSelectedAnswers({
      ...selectedAnswers,
      [qId]: optIdx,
    });
    setShowExplanation({
      ...showExplanation,
      [qId]: true,
    });

    logStudyTime(0, 1); // Log 1 MCQ solved

    // Check if they answered correctly
    if (optIdx === correctIdx) {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  };

  const isCompleted = completedChapters.includes(activeChapter.id);

  const handleMarkChapterCompleted = () => {
    completeChapter(activeChapter.id);
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 max-w-7xl mx-auto p-1 h-full min-h-[calc(100vh-5rem)] font-sans">
      {/* 1. Left Sidebar: Topics Navigation */}
      <div className="xl:col-span-3 flex flex-col space-y-4">
        <div className="rounded-2xl border-2 border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <button
            onClick={handleBack}
            className="w-full flex items-center space-x-2 text-xs font-extrabold text-slate-500 hover:text-indigo-600 transition-colors mb-4 pb-3 border-b border-slate-100 dark:border-slate-800"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{language === 'bn' ? 'অধ্যায় তালিকায় ফিরুন' : 'Back to Syllabus'}</span>
          </button>

          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-2">
            {language === 'bn' ? 'টপিকসমূহ' : 'Chapter Lessons'}
          </span>

          <nav className="space-y-1">
            {activeChapter.conceptCards.map((card: any, idx: number) => {
              const isLessonFinished = completedLessons.includes(card.id);
              const isActive = activeLessonId === card.id;
              return (
                <button
                  key={card.id}
                  onClick={() => setActiveLessonId(card.id)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left font-bold text-xs transition-all ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center space-x-2 truncate">
                    <span className="w-5 h-5 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-[10px] text-slate-400 flex-shrink-0">
                      {idx + 1}
                    </span>
                    <span className="truncate">{card.title}</span>
                  </div>
                  <CheckCircle
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLessonCompleted(card.id);
                    }}
                    className={`w-4 h-4 cursor-pointer hover:scale-115 transition-transform flex-shrink-0 ${
                      isLessonFinished ? 'text-emerald-500 fill-current bg-white rounded-full' : 'text-slate-200'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* AI Tutor chat trigger inside chapter sidebar */}
          <div className="mt-6 border-t border-slate-100 dark:border-slate-800 pt-4 text-center">
            <button
              onClick={openChatTab}
              className="w-full py-3 bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-2xl font-extrabold text-xs shadow-md shadow-indigo-500/10 hover:from-indigo-600 hover:to-purple-700 transition-all duo-btn-push flex items-center justify-center space-x-2"
            >
              <Lightbulb className="w-4 h-4 animate-bounce" />
              <span>{language === 'bn' ? 'এআই শিক্ষককে জিজ্ঞাসা করুন' : 'Ask AI Tutor'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 2. Main Content Area */}
      <div className="xl:col-span-6 space-y-6">
        {/* Core Lesson Summary */}
        <div className="rounded-2xl border-2 border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block">
              {language === 'bn' ? 'স্মার্ট স্টাডি গাইড' : 'Smart AI Study Guide'}
            </span>
            {isCompleted ? (
              <span className="flex items-center space-x-1.5 text-emerald-600 font-extrabold text-xs bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full">
                <Check className="w-4 h-4" />
                <span>{language === 'bn' ? 'অধ্যায় সম্পন্ন' : 'Chapter Finished'}</span>
              </span>
            ) : (
              <button
                onClick={handleMarkChapterCompleted}
                className="flex items-center space-x-1.5 text-indigo-600 dark:text-indigo-400 hover:underline font-extrabold text-xs bg-indigo-50/50 dark:bg-indigo-950/20 px-3 py-1 rounded-full transition-all"
              >
                <span>{language === 'bn' ? 'সম্পন্ন হিসেবে চিহ্নিত করো' : 'Mark Completed'}</span>
              </button>
            )}
          </div>

          <h2 className="text-xl font-extrabold text-slate-800 dark:text-white mt-1">
            {language === 'bn' ? activeChapter.titleBn : activeChapter.title}
          </h2>

          <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
            <MarkdownRenderer content={language === 'bn' ? activeChapter.summaryBn : activeChapter.summary} />
          </div>
        </div>

        {/* Formulas display (KaTeX) */}
        {activeChapter.formulas.length > 0 && (
          <div className="rounded-2xl border-2 border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-4">
            <div className="flex items-center space-x-2 text-indigo-600">
              <Award className="w-5 h-5 animate-float" />
              <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
                {language === 'bn' ? 'গুরুত্বপূর্ণ গাণিতিক সূত্রাবলী' : 'Key Mathematical Formulas'}
              </h3>
            </div>
            <div className="grid grid-cols-1 gap-3 pt-2">
              {activeChapter.formulas.map((formula: any, idx: number) => (
                <div
                  key={idx}
                  className="flex flex-col p-3 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 shadow-inner"
                >
                  <MarkdownRenderer content={`$$${formula}$$`} />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active Concept Card / Topics detail block */}
        <AnimatePresence mode="wait">
          {activeChapter.conceptCards.map((card: any) => {
            if (card.id !== activeLessonId) return null;
            const isBookmarked = bookmarkedTopics.includes(card.id);
            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl border-2 border-indigo-100 bg-indigo-50/20 p-6 shadow-sm dark:border-indigo-900/10 space-y-4 relative"
              >
                <button
                  onClick={() => toggleBookmarkTopic(card.id)}
                  className={`absolute right-4 top-4 p-2 rounded-xl border transition-all ${
                    isBookmarked
                      ? 'bg-amber-50 border-amber-200 text-amber-500'
                      : 'bg-white border-slate-100 text-slate-400'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                </button>

                <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block">
                  {language === 'bn' ? 'সচিত্র ধারণা পত্র' : 'Interactive Concept Card'}
                </span>

                <h3 className="text-base font-extrabold text-slate-800 dark:text-white">{card.title}</h3>
                <p className="text-xs leading-relaxed font-semibold text-slate-600 dark:text-slate-300 pt-1">
                  {card.description}
                </p>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Interactive MCQs self-assessment */}
        {activeChapter.mcqs.length > 0 && (
          <div className="rounded-2xl border-2 border-slate-100 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6">
            <div className="flex items-center space-x-2 text-indigo-600">
              <HelpCircle className="w-5 h-5" />
              <h3 className="text-base font-extrabold text-slate-800 dark:text-white">
                {language === 'bn' ? 'অধ্যায় কুইজ ও আত্মমূল্যায়ন' : 'Chapter Quiz & Self-Assessment'}
              </h3>
            </div>

            <div className="space-y-6 divide-y divide-slate-100 dark:divide-slate-800">
              {activeChapter.mcqs.map((q: any, qIdx: number) => {
                const selectedOpt = selectedAnswers[q.id];
                const hasAnswered = selectedOpt !== undefined;
                const isSaved = savedQuestions.some((sq) => sq.id === q.id);

                return (
                  <div key={q.id} className={`${qIdx > 0 ? 'pt-6' : ''} space-y-4`}>
                    <div className="flex justify-between items-start">
                      <h4 className="text-sm font-extrabold text-slate-800 dark:text-white leading-relaxed max-w-[85%]">
                        {qIdx + 1}. {q.question}
                      </h4>

                      {/* Bookmark MCQ */}
                      <button
                        onClick={() => {
                          if (isSaved) {
                            removeQuestion(q.id);
                          } else {
                            saveQuestion(q.id, q.question, q.options[q.correctAnswer], activeChapter.id);
                          }
                        }}
                        className={`p-1.5 rounded-lg border transition-all ${
                          isSaved
                            ? 'bg-amber-50 border-amber-100 text-amber-500'
                            : 'bg-slate-50 border-slate-100 text-slate-400'
                        }`}
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5">
                      {q.options.map((opt: any, optIdx: number) => {
                        const isSelected = selectedOpt === optIdx;
                        const isCorrect = optIdx === q.correctAnswer;
                        
                        let optStyle = 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900';
                        if (hasAnswered) {
                          if (isCorrect) {
                            optStyle = 'border-emerald-200 bg-emerald-50/50 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/20 dark:text-emerald-400';
                          } else if (isSelected) {
                            optStyle = 'border-red-200 bg-red-50/50 text-red-800 dark:border-red-900 dark:bg-red-950/20 dark:text-red-400';
                          } else {
                            optStyle = 'border-slate-100 bg-white opacity-60 dark:border-slate-800 dark:bg-slate-900';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            disabled={hasAnswered}
                            onClick={() => handleOptionClick(q.id, optIdx, q.correctAnswer)}
                            className={`w-full flex items-center justify-between p-3 border-2 rounded-xl text-left font-bold text-xs transition-all duo-btn-push ${optStyle}`}
                          >
                            <span>{opt}</span>
                            {hasAnswered && isCorrect && <Check className="w-4 h-4 text-emerald-500" />}
                            {hasAnswered && isSelected && !isCorrect && <X className="w-4 h-4 text-red-500" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation */}
                    {showExplanation[q.id] && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="p-3.5 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 rounded-xl space-y-1.5"
                      >
                        <div className="flex items-center space-x-1.5 text-xs font-bold text-indigo-600">
                          <Lightbulb className="w-4 h-4 fill-current" />
                          <span>{language === 'bn' ? 'সঠিক উত্তরের ব্যাখ্যা:' : 'Explanation:'}</span>
                        </div>
                        <p className="text-[11px] font-semibold leading-relaxed text-slate-500 dark:text-slate-400">
                          {q.explanation}
                        </p>
                      </motion.div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. Right Sidebar: Notes & Timeline */}
      <div className="xl:col-span-3 flex flex-col space-y-4">
        {/* Study Notepad */}
        <div className="rounded-2xl border-2 border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3 flex flex-col">
          <div className="flex justify-between items-center pb-2 border-b border-slate-100 dark:border-slate-800">
            <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest">
              {language === 'bn' ? 'ডিজিটাল নোটপ্যাড' : 'Chapter Notebook'}
            </span>

            <button
              onClick={handleSaveNote}
              className={`p-1.5 rounded-lg border transition-all flex items-center space-x-1 ${
                isSavedVisual
                  ? 'bg-emerald-50 border-emerald-100 text-emerald-500'
                  : 'bg-indigo-50 border-indigo-100 text-indigo-600'
              }`}
            >
              {isSavedVisual ? <Check className="w-3.5 h-3.5" /> : <Save className="w-3.5 h-3.5" />}
              <span className="text-[10px] font-extrabold">{isSavedVisual ? 'saved' : 'save'}</span>
            </button>
          </div>

          <textarea
            placeholder={
              language === 'bn'
                ? 'পড়াশোনার সময় যেকোনো গুরুত্বপূর্ণ তথ্য এখানে নোট করে রাখো...'
                : 'Write down key observations or formulas while studying...'
            }
            value={localNote}
            onChange={(e) => setLocalNote(e.target.value)}
            rows={5}
            className="w-full p-3 rounded-xl border border-slate-100 dark:border-slate-800 focus:outline-none focus:border-indigo-500 font-semibold text-xs leading-relaxed dark:bg-slate-800 dark:text-white resize-none"
          />
        </div>

        {/* Saved/Bookmarked Questions */}
        <div className="rounded-2xl border-2 border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block pb-2 border-b border-slate-100 dark:border-slate-800">
            {language === 'bn' ? 'সংরক্ষিত প্রশ্নাবলী' : 'Bookmarked Questions'}
          </span>

          {savedQuestions.length > 0 ? (
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {savedQuestions.map((q: any) => (
                <div
                  key={q.id}
                  className="p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 text-[10px] font-bold leading-normal relative group"
                >
                  <p className="text-slate-700 dark:text-slate-300 pr-4">{q.question}</p>
                  <p className="text-indigo-600 dark:text-indigo-400 mt-1 uppercase text-[9px] tracking-wider">
                    {language === 'bn' ? `উত্তর: ${q.answer}` : `Ans: ${q.answer}`}
                  </p>
                  <button
                    onClick={() => removeQuestion(q.id)}
                    className="absolute right-2 top-2 p-0.5 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[10px] font-bold text-slate-400 text-center py-4">
              {language === 'bn' ? 'কোনো প্রশ্ন সংরক্ষিত নেই।' : 'No bookmarked questions.'}
            </p>
          )}
        </div>

        {/* Revision Shortcuts / Study Timeline */}
        <div className="rounded-2xl border-2 border-slate-100 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-3">
          <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest block pb-2 border-b border-slate-100 dark:border-slate-800">
            {language === 'bn' ? 'স্মার্ট রিভিশন টিপস' : 'AI Revision Shortcuts'}
          </span>

          <ul className="space-y-2 text-[10px] font-semibold text-slate-500 leading-normal pl-4 list-disc">
            {(language === 'bn' ? activeChapter.revisionTipsBn : activeChapter.revisionTips).map((tip: any, i: number) => (
              <li key={i}>{tip}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
