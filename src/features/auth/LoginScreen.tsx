import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { GraduationCap, ArrowRight, User, BookOpen, Smile, Sparkles, Plus, Trash2, LogIn } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { Grade, StudentProfile } from '../../types';

const loginSchema = z.object({
  name: z.string().min(2, { message: 'নাম অন্তত ২ অক্ষরের হতে হবে / Name must be at least 2 characters' }),
  grade: z.string().min(1, { message: 'শ্রেণী নির্বাচন করো / Please select your grade' }),
  language: z.enum(['bn', 'en']),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginScreen: React.FC = () => {
  const { profiles, addProfile, switchProfile, deleteProfile } = useStore();
  const [showCreateForm, setShowCreateForm] = useState(profiles.length === 0);
  const [selectedAvatar, setSelectedAvatar] = useState<string>('tiger');
  const [langPreference, setLangPreference] = useState<'bn' | 'en'>('bn');

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isValid },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      name: '',
      grade: '5',
      language: 'bn',
    },
  });

  const language = watch('language');

  const onSubmit = (data: LoginFormValues) => {
    const gradeVal = data.grade as Grade;
    const newProfile: StudentProfile = {
      name: data.name,
      grade: gradeVal,
      language: data.language,
      avatar: selectedAvatar,
      xp: 20, // Welcome bonus
    };
    addProfile(newProfile);
    reset();
  };

  const avatars = [
    { id: 'tiger', emoji: '🐯', label: 'বাঘ (Tiger)' },
    { id: 'lion', emoji: '🦁', label: 'সিংহ (Lion)' },
    { id: 'owl', emoji: '🦉', label: 'পেঁচা (Owl)' },
    { id: 'panda', emoji: '🐼', label: 'পান্ডা (Panda)' },
  ];

  const getAvatarEmoji = (id: string) => {
    const found = avatars.find((a) => a.id === id);
    return found ? found.emoji : '🐯';
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-slate-50 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      {/* Left side: Premium Animated Brand Introduction */}
      <div className="lg:col-span-5 bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-800 text-white p-12 flex flex-col justify-between relative overflow-hidden">
        {/* Floating background blobs */}
        <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-white/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-[-100px] right-[-100px] w-[450px] h-[450px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex items-center space-x-4 z-10">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-white text-indigo-700 shadow-xl font-black text-3xl transition-transform hover:scale-105 duration-200">
            শ
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight">শিক্ষক Assistant AI</h1>
            <span className="text-xs text-indigo-200 font-bold uppercase tracking-widest leading-none mt-1 block">
              Smart AI School Notebook
            </span>
          </div>
        </div>

        <div className="my-auto py-10 z-10 max-w-md space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <span className="bg-white/10 text-indigo-100 text-sm font-extrabold px-4 py-2 rounded-full inline-flex border border-white/10 uppercase tracking-wider items-center gap-1.5 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              Grades 1 to 10 Syllabus
            </span>
            <h2 className="text-4xl lg:text-5xl font-black leading-tight tracking-tight">
              {langPreference === 'bn' 
                ? 'পড়াশোনা হোক চমৎকার ও আনন্দদায়ক!' 
                : 'Interactive Learning Made Magical!'}
            </h2>
            <p className="text-base lg:text-lg text-indigo-100/90 leading-relaxed font-semibold">
              {langPreference === 'bn'
                ? 'আই-চালিত টিউটর, ইন্টারেক্টিভ কুইজ, গণিত সূত্র এবং হাতের লেখার হোমওয়ার্ক মূল্যায়নের মাধ্যমে তোমার স্কুল সিলেবাস ঝালিয়ে নাও সহজে।'
                : 'Master your national curriculum with a context-guided AI tutor, interactive MCQs, mathematical LaTeX formulas, and handwritten work grading.'}
            </p>
          </motion.div>

          <div className="mt-8 space-y-5">
            {[
              { text: langPreference === 'bn' ? 'ব্যক্তিগতকৃত স্কুল এআই শিক্ষক' : 'Personalized Curriculum AI Tutor', icon: Smile },
              { text: langPreference === 'bn' ? 'গণিত সূত্র ও ধারণা ড্যাশবোর্ড' : 'LaTeX Formulas & Concepts Notebook', icon: BookOpen },
              { text: langPreference === 'bn' ? 'হোমওয়ার্ক মূল্যায়ন ও ওসিআর স্ক্যানার' : 'Worksheet OCR Scanner & Feedback', icon: GraduationCap }
            ].map((feature, i) => (
              <div key={i} className="flex items-center space-x-4 text-indigo-50 text-base lg:text-lg font-extrabold">
                <div className="p-2.5 rounded-xl bg-white/10 text-white shadow-inner flex-shrink-0">
                  <feature.icon className="w-5.5 h-5.5" />
                </div>
                <span>{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic language switch inside branding page just to ease understanding */}
        <div className="flex justify-between items-center z-10 pt-4 border-t border-white/10">
          <div className="text-sm text-indigo-200/70 font-semibold">
            © {new Date().getFullYear()} Shikhkhok Assistant AI.
          </div>
          <button
            onClick={() => setLangPreference(langPreference === 'bn' ? 'en' : 'bn')}
            className="text-xs bg-white/10 px-3 py-1.5 rounded-full border border-white/10 font-bold hover:bg-white/20 transition-all"
          >
            {langPreference === 'bn' ? 'English (EN)' : 'বাংলা (BN)'}
          </button>
        </div>
      </div>

      {/* Right side: Beautiful Form / Account Selector */}
      <div className="lg:col-span-7 flex items-center justify-center p-6 md:p-12">
        <AnimatePresence mode="wait">
          {!showCreateForm ? (
            /* MULTIPLE ACCOUNT SWITCHER GRID */
            <motion.div
              key="selector"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-white rounded-[2.5rem] border-2 border-slate-100 p-10 md:p-12 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6"
            >
              <div className="text-center mb-6">
                <h2 className="text-3xl lg:text-4xl font-black text-slate-800 dark:text-white tracking-tight">
                  {langPreference === 'bn' ? 'স্বাগতম, শিক্ষার্থী! 👋' : 'Welcome back, Student! 👋'}
                </h2>
                <p className="text-base lg:text-lg font-extrabold text-slate-500 dark:text-slate-400 mt-2">
                  {langPreference === 'bn'
                    ? 'তোমার অ্যাকাউন্টে লগইন করো অথবা নতুন অ্যাকাউন্ট তৈরি করো'
                    : 'Select your individual account to resume learning or register new'}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 max-h-72 overflow-y-auto pr-1">
                {profiles.map((p) => (
                  <div
                    key={p.name}
                    className="p-4 rounded-3xl border-2 border-slate-100 hover:border-indigo-400 dark:border-slate-800 bg-white dark:bg-slate-900 transition-all flex items-center justify-between group"
                  >
                    <div
                      onClick={() => switchProfile(p.name)}
                      className="flex items-center space-x-4 cursor-pointer flex-1"
                    >
                      <div className="text-4xl w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 flex items-center justify-center flex-shrink-0 animate-float">
                        {getAvatarEmoji(p.avatar)}
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-slate-800 dark:text-white leading-snug">
                          {p.name}
                        </h4>
                        <span className="text-xs font-bold text-slate-400 flex items-center mt-0.5">
                          Grade {p.grade} • {p.xp} XP
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => switchProfile(p.name)}
                        className="p-2.5 rounded-xl bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-all flex items-center justify-center shadow-sm"
                        title="Login"
                      >
                        <LogIn className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => deleteProfile(p.name)}
                        className="p-2.5 rounded-xl bg-red-50 text-red-500 hover:bg-red-100 transition-all flex items-center justify-center shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete Profile"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Button: Create Profile */}
              <button
                onClick={() => setShowCreateForm(true)}
                className="w-full py-4.5 rounded-3xl border-2 border-dashed border-indigo-200 hover:border-indigo-500 text-indigo-600 font-extrabold text-base lg:text-lg flex items-center justify-center space-x-2 transition-all hover:bg-indigo-50/20 duo-btn-push"
              >
                <Plus className="w-6 h-6" />
                <span>
                  {langPreference === 'bn' ? 'নতুন অ্যাকাউন্ট তৈরি করো' : 'Create New Account'}
                </span>
              </button>
            </motion.div>
          ) : (
            /* ACCOUNT REGISTRATION FORM */
            <motion.div
              key="creator"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-white rounded-[2.5rem] border-2 border-slate-100 p-10 md:p-12 shadow-sm dark:border-slate-800 dark:bg-slate-900 space-y-6"
            >
              <div className="text-center mb-6">
                <h2 className="text-3xl lg:text-4xl font-black text-slate-800 dark:text-white tracking-tight">
                  {language === 'bn' ? 'নতুন শিক্ষার্থী অ্যাকাউন্ট 🎒' : 'New Student Registration 🎒'}
                </h2>
                <p className="text-base lg:text-lg font-extrabold text-slate-500 dark:text-slate-400 mt-2">
                  {language === 'bn'
                    ? 'তোমার নাম, শ্রেণী এবং ভাষা পছন্দ করে প্রোফাইল তৈরি করো'
                    : 'Create your individual school companion account'}
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Name Input */}
                <div className="space-y-2">
                  <label className="text-sm lg:text-base font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                    {language === 'bn' ? 'তোমার সম্পূর্ণ নাম' : 'Your Full Name'}
                  </label>
                  <div className="relative">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                    <input
                      type="text"
                      placeholder={language === 'bn' ? 'যেমন: আরিয়ান রহমান' : 'e.g. Aryan Rahman'}
                      {...register('name')}
                      className="w-full pl-14 pr-5 py-4 rounded-3xl border-2 border-slate-100 dark:border-slate-800 font-extrabold text-base lg:text-lg focus:border-indigo-500 focus:outline-none dark:bg-slate-800 dark:text-white transition-colors placeholder:text-slate-400 shadow-inner"
                    />
                  </div>
                  {errors.name && (
                    <p className="text-xs lg:text-sm font-bold text-red-500 mt-1.5 pl-2">{errors.name.message}</p>
                  )}
                </div>

                {/* Grid for Grade and Language */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Grade Selector */}
                  <div className="space-y-2">
                    <label className="text-sm lg:text-base font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                      {language === 'bn' ? 'তোমার শ্রেণী' : 'Your Grade'}
                    </label>
                    <div className="relative">
                      <select
                        {...register('grade')}
                        className="w-full pl-5 pr-12 py-4 rounded-3xl border-2 border-slate-100 dark:border-slate-800 font-extrabold text-base lg:text-lg focus:border-indigo-500 focus:outline-none dark:bg-slate-800 dark:text-white transition-colors appearance-none cursor-pointer shadow-inner"
                      >
                        {Array.from({ length: 10 }, (_, i) => String(i + 1)).map((g) => (
                          <option key={g} value={g} className="font-extrabold">
                            {language === 'bn' ? `শ্রেণী ${g} (Grade ${g})` : `Grade ${g}`}
                          </option>
                        ))}
                      </select>
                      <GraduationCap className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6 pointer-events-none" />
                    </div>
                  </div>

                  {/* Language Switcher */}
                  <div className="space-y-2">
                    <label className="text-sm lg:text-base font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                      {language === 'bn' ? 'পছন্দের ভাষা' : 'Preferred Language'}
                    </label>
                    <div className="flex bg-slate-50 dark:bg-slate-800 p-2 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-inner">
                      <button
                        type="button"
                        onClick={() => setValue('language', 'bn')}
                        className={`flex-1 py-2.5 rounded-2xl font-extrabold text-xs lg:text-sm transition-all duo-btn-push ${
                          language === 'bn'
                            ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-md'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        🇧🇩 বাংলা
                      </button>
                      <button
                        type="button"
                        onClick={() => setValue('language', 'en')}
                        className={`flex-1 py-2.5 rounded-2xl font-extrabold text-xs lg:text-sm transition-all duo-btn-push ${
                          language === 'en'
                            ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-white shadow-md'
                            : 'text-slate-400 hover:text-slate-600'
                        }`}
                      >
                        🇬🇧 English
                      </button>
                    </div>
                  </div>
                </div>

                {/* Avatar Selector */}
                <div className="space-y-3 pt-2">
                  <label className="text-sm lg:text-base font-extrabold text-slate-700 dark:text-slate-300 uppercase tracking-wider block mb-1">
                    {language === 'bn' ? 'পছন্দের কার্টুন অবতার বেছে নাও' : 'Choose Your Avatar Companion'}
                  </label>
                  <div className="grid grid-cols-4 gap-4">
                    {avatars.map((av) => (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => setSelectedAvatar(av.id)}
                        className={`flex flex-col items-center justify-center p-5 rounded-[2rem] border-2 transition-all duo-btn-push ${
                          selectedAvatar === av.id
                            ? 'border-indigo-500 bg-indigo-50/40 dark:bg-indigo-950/20 shadow-inner scale-102'
                            : 'border-slate-100 dark:border-slate-800 hover:border-slate-200'
                        }`}
                      >
                        <span className="text-4xl lg:text-5xl mb-1.5 animate-float">{av.emoji}</span>
                        <span className="text-xs lg:text-sm font-extrabold text-slate-500 truncate max-w-full">
                          {language === 'bn' ? av.label.split(' ')[0] : av.id}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Grid: Back & Submit Buttons */}
                <div className="flex gap-4 pt-2">
                  {profiles.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      className="flex-1 py-4.5 rounded-3xl font-extrabold text-base lg:text-lg border-2 border-slate-100 text-slate-600 shadow-sm transition-all hover:bg-slate-50 duo-btn-push"
                    >
                      {language === 'bn' ? 'ফিরে যাও' : 'Go Back'}
                    </button>
                  )}
                  
                  <button
                    type="submit"
                    disabled={!isValid}
                    className={`flex-[2] py-4.5 rounded-3xl font-extrabold text-base lg:text-lg flex items-center justify-center space-x-2 text-white shadow-lg transition-all duo-btn-push ${
                      isValid
                        ? 'bg-gradient-to-br from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 shadow-indigo-500/20'
                        : 'bg-slate-300 dark:bg-slate-800 cursor-not-allowed text-slate-500 shadow-none'
                    }`}
                  >
                    <span>{language === 'bn' ? 'অ্যাকাউন্ট তৈরি করো' : 'Register Account'}</span>
                    <ArrowRight className="w-5.5 h-5.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
