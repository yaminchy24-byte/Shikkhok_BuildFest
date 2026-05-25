import React from 'react';
import * as Icons from 'lucide-react';

export interface BadgeDetails {
  id: string;
  name: string;
  nameBn: string;
  description: string;
  descriptionBn: string;
  iconName: keyof typeof Icons;
  bgColor: string;
  borderColor: string;
  textColor: string;
  iconColor: string;
}

export const BADGE_REGISTRY: { [id: string]: BadgeDetails } = {
  'first-step': {
    id: 'first-step',
    name: 'First Step',
    nameBn: 'প্রথম পদক্ষেপ',
    description: 'Began the learning journey on Shikhkhok AI!',
    descriptionBn: 'শিক্ষক এআই-তে পড়াশোনার যাত্রা শুরু করেছ!',
    iconName: 'Compass',
    bgColor: 'bg-indigo-50 dark:bg-indigo-950/30',
    borderColor: 'border-indigo-200 dark:border-indigo-800',
    textColor: 'text-indigo-800 dark:text-indigo-300',
    iconColor: 'text-indigo-600 dark:text-indigo-400',
  },
  'hundred-club': {
    id: 'hundred-club',
    name: '100 XP Club',
    nameBn: '১০০ এক্সপি ক্লাব',
    description: 'Earned a total of 100 Experience Points.',
    descriptionBn: 'মোট ১০০ এক্সপেরিয়েন্স পয়েন্ট অর্জন করেছ।',
    iconName: 'Sparkles',
    bgColor: 'bg-amber-50 dark:bg-amber-950/30',
    borderColor: 'border-amber-200 dark:border-amber-800',
    textColor: 'text-amber-800 dark:text-amber-300',
    iconColor: 'text-amber-500 dark:text-amber-400',
  },
  'super-student': {
    id: 'super-student',
    name: 'Super Student',
    nameBn: 'সেরা শিক্ষার্থী',
    description: 'Reached a landmark of 500 Experience Points!',
    descriptionBn: '৫০০ এক্সপেরিয়েন্স পয়েন্টের মাইলফলক ছুঁয়েছ!',
    iconName: 'Zap',
    bgColor: 'bg-red-50 dark:bg-red-950/30',
    borderColor: 'border-red-200 dark:border-red-800',
    textColor: 'text-red-800 dark:text-red-300',
    iconColor: 'text-red-500 dark:text-red-400',
  },
  'chapter-champion': {
    id: 'chapter-champion',
    name: 'Chapter Champion',
    nameBn: 'অধ্যায় চ্যাম্পিয়ন',
    description: 'Successfully completed 3 chapters.',
    descriptionBn: 'সফলভাবে ৩টি অধ্যায় সম্পন্ন করেছ।',
    iconName: 'Trophy',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950/30',
    borderColor: 'border-emerald-200 dark:border-emerald-800',
    textColor: 'text-emerald-800 dark:text-emerald-300',
    iconColor: 'text-emerald-500 dark:text-emerald-400',
  },
  'streak-enthusiast': {
    id: 'streak-enthusiast',
    name: 'Regular Learner',
    nameBn: 'নিয়মিত শিক্ষার্থী',
    description: 'Maintained a consecutive 3-day study streak.',
    descriptionBn: 'টানা ৩ দিন পড়াশোনার ধারাবাহিকতা বজায় রেখেছ।',
    iconName: 'Flame',
    bgColor: 'bg-orange-50 dark:bg-orange-950/30',
    borderColor: 'border-orange-200 dark:border-orange-800',
    textColor: 'text-orange-800 dark:text-orange-300',
    iconColor: 'text-orange-500 dark:text-orange-400',
  },
  'streak-legend': {
    id: 'streak-legend',
    name: 'Study Legend',
    nameBn: 'অধ্যবসায় কিংবদন্তি',
    description: 'Maintained an incredible 7-day study streak!',
    descriptionBn: 'টানা ৭ দিন পড়াশোনার অসাধারণ ধারাবাহিকতা বজায় রেখেছ!',
    iconName: 'Crown',
    bgColor: 'bg-purple-50 dark:bg-purple-950/30',
    borderColor: 'border-purple-200 dark:border-purple-800',
    textColor: 'text-purple-800 dark:text-purple-300',
    iconColor: 'text-purple-500 dark:text-purple-400',
  },
};

interface AchievementBadgeProps {
  badgeId: string;
  locked?: boolean;
  size?: 'sm' | 'md' | 'lg';
  language?: 'bn' | 'en';
}

export const AchievementBadge: React.FC<AchievementBadgeProps> = ({
  badgeId,
  locked = false,
  size = 'md',
  language = 'bn',
}) => {
  const details = BADGE_REGISTRY[badgeId];
  if (!details) return null;

  const IconComponent = Icons[details.iconName] as React.ComponentType<any>;

  const sizeClasses = {
    sm: 'w-12 h-12 text-lg p-2',
    md: 'w-20 h-20 text-2xl p-4',
    lg: 'w-28 h-28 text-4xl p-6',
  };

  const name = language === 'bn' ? details.nameBn : details.name;
  const description = language === 'bn' ? details.descriptionBn : details.description;

  return (
    <div className="flex flex-col items-center text-center p-3 transition-all hover:scale-105 duration-200">
      <div
        className={`relative rounded-2xl border-2 flex items-center justify-center shadow-sm ${sizeClasses[size]} ${
          locked
            ? 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400'
            : `${details.bgColor} ${details.borderColor}`
        }`}
      >
        {locked ? (
          <Icons.Lock className="w-1/2 h-1/2 text-slate-400" />
        ) : (
          <IconComponent className={`w-full h-full ${details.iconColor}`} />
        )}
        
        {!locked && (
          <span className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
          </span>
        )}
      </div>
      
      <h4 className={`mt-2 font-bold text-sm ${locked ? 'text-slate-400' : 'text-slate-800 dark:text-slate-200'}`}>
        {name}
      </h4>
      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-[120px] leading-tight mt-0.5">
        {description}
      </p>
    </div>
  );
};
