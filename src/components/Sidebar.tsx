import React from 'react';
import { Home, BookOpen, Clock, LogOut, GraduationCap, Flame, MessageSquare, Award } from 'lucide-react';
import { useStore } from '../store/useStore';

interface SidebarProps {
  activeTab: 'dashboard' | 'subject' | 'revision' | 'learning' | 'analytics';
  setActiveTab: (tab: 'dashboard' | 'subject' | 'revision' | 'learning' | 'analytics') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const { profile, logout, streakCount } = useStore();
  const lang = profile?.language || 'bn';

  if (!profile) return null;

  const menuItems = [
    {
      id: 'dashboard' as const,
      label: lang === 'bn' ? 'এআই টিউটর জিপিটি' : 'AI Tutor GPT',
      icon: MessageSquare,
      color: 'text-indigo-500',
    },
    {
      id: 'subject' as const,
      label: lang === 'bn' ? 'সিলেবাস ও অধ্যায়' : 'Syllabus & Chapters',
      icon: BookOpen,
      color: 'text-emerald-500',
    },
    {
      id: 'learning' as const,
      label: lang === 'bn' ? 'পড়ার টেবিল (Workspace)' : 'Study Workspace',
      icon: GraduationCap,
      color: 'text-sky-500',
    },
    {
      id: 'revision' as const,
      label: lang === 'bn' ? 'দৈনিক রিভিশন' : 'Daily Revision',
      icon: Clock,
      color: 'text-amber-500',
    },
    {
      id: 'analytics' as const,
      label: lang === 'bn' ? 'অগ্রগতি অ্যানালিটিক্স' : 'Study Analytics',
      icon: Award,
      color: 'text-rose-500',
    },
  ];

  return (
    <aside className="w-64 border-r-2 border-slate-100 bg-white p-5 flex flex-col h-screen sticky top-0 dark:border-slate-800 dark:bg-slate-900 z-20">
      {/* Brand Logo */}
      <div className="flex items-center space-x-3 pb-6 border-b-2 border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md shadow-indigo-500/20 font-bold text-xl">
          শ
        </div>
        <div>
          <h1 className="text-base font-extrabold text-slate-800 dark:text-white leading-none">
            শিক্ষক Assistant
          </h1>
          <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest mt-0.5 block">
            Smart AI Notebook
          </span>
        </div>
      </div>

      {/* Profile Switcher widget inside sidebar */}
      <div className="mt-5 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center space-x-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-full border border-indigo-200 bg-indigo-50 dark:bg-slate-700 flex items-center justify-center text-xl">
            {profile.avatar === 'tiger' && '🐯'}
            {profile.avatar === 'lion' && '🦁'}
            {profile.avatar === 'owl' && '🦉'}
            {profile.avatar === 'panda' && '🐼'}
          </div>
          {streakCount > 0 && (
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full p-0.5 border border-white text-white">
              <Flame className="w-3 h-3 fill-current" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
            {profile.name}
          </h4>
          <span className="text-[10px] text-slate-500 dark:text-slate-400 flex items-center mt-0.5">
            <GraduationCap className="w-3 h-3 mr-1 text-indigo-500" />
            {lang === 'bn' ? `শ্রেণী ${profile.grade}` : `Grade ${profile.grade}`}
          </span>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className="mt-6 flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold text-sm transition-all duration-150 duo-btn-push ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Logout switcher */}
      <div className="border-t border-slate-100 dark:border-slate-800 pt-4 mt-auto">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl font-bold text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-all duration-150"
        >
          <LogOut className="w-5 h-5" />
          <span>{lang === 'bn' ? 'অ্যাকাউন্ট পরিবর্তন' : 'Switch Account'}</span>
        </button>
      </div>
    </aside>
  );
};
