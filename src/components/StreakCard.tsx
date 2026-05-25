import React from 'react';
import { Flame, Sparkles, Trophy, Calendar } from 'lucide-react';
import { useStore } from '../store/useStore';

interface StreakCardProps {
  language?: 'bn' | 'en';
}

export const StreakCard: React.FC<StreakCardProps> = ({ language = 'bn' }) => {
  const { streakCount, xp, dailyGoalCompleted } = useStore();

  const title = language === 'bn' ? 'পড়াশোনার ধারাবাহিকতা (Streak)' : 'Daily Learning Streak';
  const subtitle = dailyGoalCompleted
    ? (language === 'bn' ? 'আজকের লক্ষ্য পূরণ হয়েছে! 🎉' : 'Daily Goal Completed! 🎉')
    : (language === 'bn' ? 'আজকের লক্ষ্য পূরণ করো!' : 'Complete your goal today!');
  
  const xpLabel = language === 'bn' ? 'মোট এক্সপি (Total XP)' : 'Total XP';

  return (
    <div className="relative overflow-hidden rounded-2xl border-2 border-amber-100 bg-amber-50/50 p-5 shadow-sm dark:border-amber-900/30 dark:bg-amber-950/10">
      {/* Decorative sparkles */}
      <div className="absolute right-3 top-3 text-amber-300 animate-pulse-slow">
        <Sparkles className="w-5 h-5" />
      </div>

      <div className="flex items-center space-x-4">
        {/* Streak Flame circle */}
        <div className={`relative flex items-center justify-center w-16 h-16 rounded-2xl transition-transform duration-300 hover:scale-110 ${
          streakCount > 0 
            ? 'bg-gradient-to-br from-amber-400 to-orange-500 shadow-md shadow-orange-500/20 text-white animate-float' 
            : 'bg-slate-100 text-slate-400'
        }`}>
          <Flame className={`w-9 h-9 ${streakCount > 0 ? 'fill-current' : ''}`} />
          {streakCount > 0 && (
            <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-red-500 text-xs font-bold text-white">
              {streakCount}
            </span>
          )}
        </div>

        <div className="flex-1">
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">{title}</h3>
          <p className="text-sm font-semibold text-amber-600 dark:text-amber-400 mt-0.5">{subtitle}</p>
        </div>
      </div>

      {/* Progress metrics inside */}
      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-amber-100/60 dark:border-amber-950/20 pt-3">
        <div className="flex items-center space-x-2 bg-white/60 dark:bg-slate-900/40 p-2 rounded-xl border border-amber-100/40">
          <Trophy className="w-4 h-4 text-indigo-500" />
          <div className="leading-tight">
            <p className="text-[10px] text-slate-400 dark:text-slate-500">{xpLabel}</p>
            <p className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">{xp} XP</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-white/60 dark:bg-slate-900/40 p-2 rounded-xl border border-amber-100/40">
          <Calendar className="w-4 h-4 text-emerald-500" />
          <div className="leading-tight">
            <p className="text-[10px] text-slate-400 dark:text-slate-500">
              {language === 'bn' ? 'ধারাবাহিক দিন' : 'Consecutive Days'}
            </p>
            <p className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
              {streakCount} {language === 'bn' ? 'দিন' : 'days'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
