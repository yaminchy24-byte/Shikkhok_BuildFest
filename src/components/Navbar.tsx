import React from 'react';
import { Award, Globe, GraduationCap } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Grade } from '../types';

export const Navbar: React.FC = () => {
  const { profile, setProfile, selectedGrade, setSelectedGrade, xp } = useStore();

  if (!profile) return null;

  const currentLang = profile.language;

  // Toggle preferred language
  const toggleLanguage = () => {
    setProfile({
      ...profile,
      language: currentLang === 'bn' ? 'en' : 'bn',
    });
  };

  const handleGradeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value as Grade;
    setSelectedGrade(val);
    setProfile({
      ...profile,
      grade: val,
    });
  };

  const grades: Grade[] = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

  return (
    <header className="h-16 border-b-2 border-slate-100 bg-white/80 backdrop-blur-md px-6 flex items-center justify-between sticky top-0 dark:border-slate-800 dark:bg-slate-900/80 z-10 w-full">
      {/* Search / Context info */}
      <div className="flex items-center space-x-3">
        <div className="flex items-center space-x-1.5 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 px-3 py-1.5 rounded-full border border-slate-100 dark:border-slate-800 text-xs font-bold">
          <GraduationCap className="w-4 h-4 text-indigo-500" />
          <span>
            {currentLang === 'bn' ? 'বর্তমান শ্রেণী:' : 'Active Grade:'}
          </span>
          <select
            value={selectedGrade || profile.grade}
            onChange={handleGradeChange}
            className="bg-transparent border-none text-indigo-600 dark:text-indigo-400 font-extrabold focus:outline-none cursor-pointer text-xs"
          >
            {grades.map((g) => (
              <option key={g} value={g} className="text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900">
                {currentLang === 'bn' ? `শ্রেণী ${g}` : `Grade ${g}`}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Toolbar actions */}
      <div className="flex items-center space-x-4">
        {/* XP Point Counter */}
        <div className="flex items-center space-x-1.5 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-100/50 dark:border-indigo-900/20 px-3.5 py-1.5 rounded-full text-indigo-600 dark:text-indigo-400">
          <Award className="w-4 h-4 text-indigo-500 animate-float" />
          <span className="text-xs font-extrabold tracking-wide uppercase">
            {xp} XP
          </span>
        </div>

        {/* Language Toggler */}
        <button
          onClick={toggleLanguage}
          className="flex items-center space-x-2 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700 px-3 py-1.5 rounded-full text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duo-btn-push"
        >
          <Globe className="w-4 h-4 text-slate-500" />
          <span>
            {currentLang === 'bn' ? 'EN (English)' : 'বাংলা (BN)'}
          </span>
        </button>
      </div>
    </header>
  );
};
