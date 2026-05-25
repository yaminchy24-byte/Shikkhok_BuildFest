import React, { useRef, useEffect, useState } from 'react';
import { useChat } from '@ai-sdk/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, Mic, MicOff, AlertCircle, RefreshCw, GraduationCap, Paperclip, X, BookOpen, AlertTriangle } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { getSubjectsForGrade } from '../../utils/mockSyllabus';
import { MarkdownRenderer } from '../../components/MarkdownRenderer';

interface ChatScreenProps {
  language: 'bn' | 'en';
}

export const ChatScreen: React.FC<ChatScreenProps> = ({ language }) => {
  const {
    profile,
    selectedGrade,
    selectedSubjectId,
    selectedChapterId,
    setSelectedSubjectId,
    setSelectedChapterId,
    logStudyTime,
  } = useStore();

  const [isRecording, setIsRecording] = useState(false);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!profile) return null;

  const currentGrade = selectedGrade || profile.grade;
  const subjects = getSubjectsForGrade(currentGrade);
  const activeSubject = subjects.find((s) => s.id === selectedSubjectId) || subjects[0];
  const activeChapter = activeSubject?.chapters.find((ch: any) => ch.id === selectedChapterId) || activeSubject?.chapters[0];

  // Setup Vercel AI SDK useChat hook
  const {
    messages,
    append,
    isLoading,
    error,
  } = useChat({
    api: '/api/chat',
    body: {
      grade: currentGrade,
      subject: activeSubject?.name,
      chapter: activeChapter?.title,
      chapterSummary: activeChapter?.summary,
      language: language,
    },
    id: `chat-${activeChapter?.id || 'global'}`,
    onFinish: () => {
      logStudyTime(0, 0); // Trigger streak increment
    },
  }) as any;

  // Keep scroll focused at the bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, isScanning]);

  const [input, setInput] = useState('');

  // Suggested Prompts
  const suggestedPrompts = [
    { label: language === 'bn' ? 'সহজ করে বুঝাও' : 'Explain this easier', prompt: language === 'bn' ? 'দয়া করে এই বিষয়টি আর একটু সহজ ভাষায় বুঝিয়ে বলবেন?' : 'Can you explain this concept in simpler words?' },
    { label: language === 'bn' ? 'বাস্তব উদাহরণ দাও' : 'Give me examples', prompt: language === 'bn' ? 'এই অধ্যায়টির কিছু বাস্তব জীবনের উদাহরণ দিন।' : 'Can you give me some real-life examples related to this chapter?' },
    { label: language === 'bn' ? 'কুইজ ধরো' : 'Quiz me', prompt: language === 'bn' ? 'আমাকে এই অধ্যায় থেকে একটি প্রশ্ন বা কুইজ জিজ্ঞাসা করো।' : 'Please ask me a practice question or quiz related to this topic.' },
    { label: language === 'bn' ? 'বাংলায় ব্যাখ্যা করো' : 'Explain in Bangla', prompt: 'Please explain the core formulas of this chapter in clear Bengali language.' },
  ];

  const handleChipClick = (promptText: string) => {
    setInput(promptText);
  };

  // Mock voice input
  const toggleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setInput(language === 'bn' ? 'ভগ্নাংশ ও দশমিকের গুণ কীভাবে কাজ করে?' : 'How does multiplication of fractions work?');
      }, 2500);
    } else {
      setIsRecording(false);
    }
  };

  // Handle file uploading and scanning directly inside chat
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const previewUrl = URL.createObjectURL(file);
      setAttachedFile(previewUrl);
      
      // Start inline scanning animation
      setIsScanning(true);
      setScanProgress(0);

      const interval = setInterval(() => {
        setScanProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsScanning(false);
              setAttachedFile(null);
              // Append simulated OCR extraction evaluation prompt into chat
              const ocrFormula = '$$\\frac{1}{2} + 0.25 = \\frac{1}{2} + \\frac{1}{5} = \\frac{5+2}{10} = 0.7$$';
              const promptContent = language === 'bn'
                ? `দয়া করে আমার এই হাতের লেখার হোমওয়ার্কটি মূল্যায়ন করো: ${ocrFormula}. লাইন ২-এ কি কোনো ভুল আছে? সঠিক উত্তর ও ভুলগুলো বুঝিয়ে দাও।`
                : `Evaluate my handwritten homework image: ${ocrFormula}. Highlight if there is a mistake in Line 2, and provide a score.`;
              
              append({ role: 'user', content: promptContent });
            }, 600);
            return 100;
          }
          return prev + 10;
        });
      }, 200);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || isScanning) return;
    append({ role: 'user', content: input });
    setInput('');
  };

  return (
    <div className="flex flex-col rounded-[2.5rem] border-2 border-slate-100 bg-white h-[calc(100vh-12rem)] shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden font-sans flex-1">
      {/* Dynamic ChatGPT-like header: Select subject and chapter */}
      <div className="bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-700 text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between shadow-md gap-4 z-10">
        <div className="flex items-center space-x-3">
          <div className="w-11 h-11 rounded-2xl bg-white/10 flex items-center justify-center text-white">
            <Sparkles className="w-6 h-6 fill-current animate-pulse-slow text-amber-300" />
          </div>
          <div>
            <h3 className="text-base font-extrabold flex items-center space-x-1.5">
              <span>{language === 'bn' ? 'এআই টিউটর জিপিটি' : 'AI Tutor GPT Workspace'}</span>
              <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full font-black uppercase tracking-wider">
                Online
              </span>
            </h3>
            <p className="text-[10px] text-indigo-100 font-bold block mt-0.5">
              {language === 'bn' ? 'তোমার স্কুলের পার্সোনালাইজড ড্যাশবোর্ড' : 'Your smart curriculum AI tutor'}
            </p>
          </div>
        </div>

        {/* Dropdown selectors for Subject & Chapter */}
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1.5 bg-white/10 px-3 py-1.5 rounded-2xl border border-white/10 text-xs font-bold">
            <BookOpen className="w-4 h-4 text-amber-300" />
            <select
              value={activeSubject.id}
              onChange={(e) => setSelectedSubjectId(e.target.value)}
              className="bg-transparent border-none text-white font-extrabold focus:outline-none cursor-pointer text-xs"
            >
              {subjects.map((sub) => (
                <option key={sub.id} value={sub.id} className="text-slate-800 bg-white">
                  {language === 'bn' ? sub.nameBn : sub.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center space-x-1.5 bg-white/10 px-3 py-1.5 rounded-2xl border border-white/10 text-xs font-bold max-w-[200px]">
            <GraduationCap className="w-4 h-4 text-emerald-300" />
            <select
              value={activeChapter?.id || ''}
              onChange={(e) => setSelectedChapterId(e.target.value)}
              className="bg-transparent border-none text-white font-extrabold focus:outline-none cursor-pointer text-xs max-w-[130px] truncate"
            >
              {activeSubject?.chapters.map((ch: any) => (
                <option key={ch.id} value={ch.id} className="text-slate-800 bg-white truncate">
                  {language === 'bn' ? ch.titleBn : ch.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Suggested prompts banner */}
      {messages.length === 0 && !isScanning && (
        <div className="bg-indigo-50/40 border-b border-indigo-100/30 p-4 dark:bg-indigo-950/10 dark:border-indigo-950/20">
          <div className="max-w-xl mx-auto space-y-2">
            <p className="text-xs font-extrabold text-indigo-700 dark:text-indigo-400">
              {language === 'bn' ? 'পরামর্শকৃত কিছু প্রশ্ন (Smart prompts):' : 'Suggested starting prompts:'}
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChipClick(chip.prompt)}
                  className="bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 border-2 border-indigo-100/50 dark:border-indigo-950/20 text-indigo-700 dark:text-indigo-300 font-extrabold text-xs px-3.5 py-1.5 rounded-full transition-all duo-btn-push"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Messages body */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-5 bg-slate-50/20 dark:bg-slate-950/10"
      >
        <AnimatePresence>
          {messages.length === 0 && !isScanning ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center h-full text-center max-w-md mx-auto space-y-5 py-8"
            >
              <div className="text-6xl animate-float">🤖</div>
              <div>
                <h4 className="text-xl font-black text-slate-800 dark:text-white">
                  {language === 'bn' ? 'আজকের পাঠ নিয়ে তোমার কী প্রশ্ন আছে?' : 'What would you like to master today?'}
                </h4>
                <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 font-semibold mt-2">
                  {language === 'bn'
                    ? `আমি তোমার ${activeSubject ? (language === 'bn' ? activeSubject.nameBn : activeSubject.name) : ''} বিষয়ের "${activeChapter ? (language === 'bn' ? activeChapter.titleBn : activeChapter.title) : ''}" অধ্যায়ের টিউটর। হাতের লেখার হোমওয়ার্ক মূল্যায়ন করতে কাগজের ছবি আপলোড করো বা কুইজ সমাধান করতে বলো!`
                    : `I am your personal edtech tutor for "${activeChapter?.title}". Type questions, upload photos of handwritten worksheets for OCR scoring, or request custom interactive quizzes.`}
                </p>
              </div>
            </motion.div>
          ) : (
            messages.map((m: any) => {
              const isAssistant = m.role === 'assistant';
              return (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${isAssistant ? 'justify-start' : 'justify-end'}`}
                >
                  <div className={`flex items-start space-x-3 max-w-[85%] ${isAssistant ? '' : 'flex-row-reverse space-x-reverse'}`}>
                    {/* Avatar companion */}
                    <div className="w-10 h-10 rounded-2xl border border-slate-100 flex items-center justify-center text-xl shadow-sm flex-shrink-0 bg-white font-bold animate-float">
                      {isAssistant ? '🤖' : '🐯'}
                    </div>

                    {/* Chat Bubble card */}
                    <div className={`p-5 rounded-3xl shadow-sm leading-relaxed text-sm font-semibold ${
                      isAssistant
                        ? 'bg-white border-2 border-slate-100 text-slate-700 dark:bg-slate-800 dark:border-slate-700 dark:text-slate-200'
                        : 'bg-indigo-600 text-white shadow-indigo-600/10'
                    }`}>
                      <MarkdownRenderer content={m.content} />
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}

          {/* Inline OCR scanning state overlay */}
          {isScanning && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-end pr-8"
            >
              <div className="relative rounded-2xl border-2 border-indigo-200 overflow-hidden bg-slate-50 p-2 max-w-sm shadow-md flex flex-col items-center">
                <img
                  src={attachedFile || ''}
                  alt="Scanning worksheet"
                  className="max-h-[160px] object-contain rounded-xl"
                />
                
                {/* scanning laser overlay */}
                <div className="absolute inset-0 bg-indigo-500/10 flex flex-col justify-between pointer-events-none">
                  <motion.div
                    initial={{ y: 0 }}
                    animate={{ y: [0, 160, 0] }}
                    transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                    className="h-1 bg-indigo-500 shadow-md shadow-indigo-500/50 w-full"
                  />
                </div>
                
                <div className="bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-indigo-200 text-indigo-600 font-extrabold text-[10px] shadow-sm flex items-center space-x-1.5 mt-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>OCR Scanning Workspace... {scanProgress}%</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Typing Indicator */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex items-center space-x-3 max-w-[80%]">
                <div className="w-10 h-10 rounded-2xl border border-slate-100 flex items-center justify-center text-xl shadow-sm bg-white font-bold">
                  🤖
                </div>
                <div className="p-4 bg-white border-2 border-slate-100 dark:bg-slate-800 dark:border-slate-700 rounded-3xl flex items-center space-x-1 shadow-sm">
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-typing" />
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-typing [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-indigo-500 rounded-full animate-typing [animation-delay:0.4s]" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Error Banner */}
          {error && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="p-4 bg-red-50 border-2 border-red-200 rounded-2xl text-red-700 font-extrabold text-sm flex items-center space-x-2 max-w-md mx-auto"
            >
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
              <span>{language === 'bn' ? 'এআই শিক্ষক কানেক্ট করা যায়নি। আবার চেষ্টা করুন।' : 'Unable to connect to AI Tutor. Try again.'}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Input controls form */}
      <div className="p-4 border-t-2 border-slate-100 bg-white dark:border-slate-800 dark:bg-slate-900 z-10">
        <form onSubmit={handleFormSubmit} className="flex items-center space-x-3 max-w-4xl mx-auto">
          {/* File Attachment Uploader Button (Paperclip) */}
          <label className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-500 hover:text-indigo-600 transition-all cursor-pointer duo-btn-push flex items-center justify-center shadow-inner">
            <Paperclip className="w-5.5 h-5.5" />
            <input
              type="file"
              accept="image/*"
              disabled={isLoading || isScanning}
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>

          {/* Voice Input Button */}
          <button
            type="button"
            onClick={toggleRecording}
            disabled={isLoading || isScanning}
            className={`p-4 rounded-2xl border transition-all duo-btn-push relative shadow-inner ${
              isRecording
                ? 'bg-red-50 border-red-200 text-red-500'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }`}
          >
            {isRecording ? <MicOff className="w-5.5 h-5.5 animate-pulse" /> : <Mic className="w-5.5 h-5.5" />}
            {isRecording && (
              <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
            )}
          </button>

          {/* Text Input */}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={
              isRecording
                ? (language === 'bn' ? 'রেকর্ডিং হচ্ছে... কথা বলুন' : 'Listening... Speak now')
                : isScanning
                  ? (language === 'bn' ? 'হোমওয়ার্ক স্ক্যান হচ্ছে...' : 'Scanning worksheet...')
                  : (language === 'bn' ? 'এখানে প্রশ্ন লেখো বা ফাইল ড্রপ করো...' : 'Type study questions, attach papers, or ask anything...')
            }
            disabled={isRecording || isScanning}
            className="flex-1 px-5 py-4 rounded-2xl border-2 border-slate-100 dark:border-slate-800 font-extrabold focus:border-indigo-500 focus:outline-none dark:bg-slate-800 dark:text-white transition-colors text-sm lg:text-base placeholder:text-slate-400 shadow-inner"
          />

          {/* Send button */}
          <button
            type="submit"
            disabled={!input.trim() || isLoading || isRecording || isScanning}
            className={`p-4 rounded-2xl text-white shadow-md transition-all duo-btn-push ${
              input.trim() && !isLoading && !isRecording && !isScanning
                ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 shadow-indigo-500/20 animate-pulse'
                : 'bg-slate-300 dark:bg-slate-800 text-slate-500 shadow-none cursor-not-allowed'
            }`}
          >
            <Send className="w-5.5 h-5.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
