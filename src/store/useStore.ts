import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { StudentProfile, Grade, StudyActivity, RevisionDay } from '../types';

interface StoreState {
  // Auth state
  profile: StudentProfile | null;
  profiles: StudentProfile[];
  setProfile: (profile: StudentProfile) => void;
  addProfile: (profile: StudentProfile) => void;
  switchProfile: (name: string) => void;
  deleteProfile: (name: string) => void;
  logout: () => void;

  // Active navigation
  selectedGrade: Grade | null;
  selectedSubjectId: string | null;
  selectedChapterId: string | null;
  setSelectedGrade: (grade: Grade | null) => void;
  setSelectedSubjectId: (id: string | null) => void;
  setSelectedChapterId: (id: string | null) => void;

  // Gamification & Progress
  streakCount: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  dailyGoalCompleted: boolean;
  xp: number;
  completedChapters: string[]; // List of chapter IDs
  completedLessons: string[]; // List of topic / concept card IDs
  studyActivities: StudyActivity[]; // History of study time
  badges: string[]; // Unlocked badge IDs

  addXp: (amount: number) => void;
  completeChapter: (chapterId: string) => void;
  toggleLessonCompleted: (lessonId: string) => void;
  incrementStreak: () => void;
  logStudyTime: (minutes: number, mcqsSolved: number) => void;

  // Notes
  notes: { [chapterId: string]: string };
  saveNote: (chapterId: string, content: string) => void;

  // Bookmarks
  savedQuestions: { id: string; question: string; answer: string; chapterId: string }[];
  saveQuestion: (id: string, question: string, answer: string, chapterId: string) => void;
  removeQuestion: (id: string) => void;
  bookmarkedTopics: string[]; // Bookmarked conceptCard IDs
  toggleBookmarkTopic: (id: string) => void;

  // Revisions
  revisionTimeline: RevisionDay[];
  addRevisionTopic: (subjectName: string, chapterName: string, chapterId: string, summary: string, summaryBn: string) => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Auth state
      profile: null,
      profiles: [],
      setProfile: (profile) => set({ profile }),
      addProfile: (profile) => {
        const currentProfiles = get().profiles;
        const exists = currentProfiles.some((p) => p.name.trim().toLowerCase() === profile.name.trim().toLowerCase());
        let updated = currentProfiles;
        
        if (!exists) {
          updated = [...currentProfiles, profile];
        } else {
          updated = currentProfiles.map((p) => 
            p.name.trim().toLowerCase() === profile.name.trim().toLowerCase() ? profile : p
          );
        }
        
        set({ profiles: updated, profile, selectedGrade: profile.grade, xp: profile.xp });
      },
      switchProfile: (name) => {
        const target = get().profiles.find((p) => p.name === name);
        if (target) {
          set({
            profile: target,
            selectedGrade: target.grade,
            xp: target.xp,
          });
        }
      },
      deleteProfile: (name) => {
        const remaining = get().profiles.filter((p) => p.name !== name);
        const currentProfile = get().profile;
        set({
          profiles: remaining,
          profile: currentProfile?.name === name ? (remaining[0] || null) : currentProfile,
        });
      },
      logout: () => set({ profile: null, selectedGrade: null, selectedSubjectId: null, selectedChapterId: null }),

      // Active navigation
      selectedGrade: null,
      selectedSubjectId: null,
      selectedChapterId: null,
      setSelectedGrade: (selectedGrade) => set({ selectedGrade, selectedSubjectId: null, selectedChapterId: null }),
      setSelectedSubjectId: (selectedSubjectId) => set({ selectedSubjectId, selectedChapterId: null }),
      setSelectedChapterId: (selectedChapterId) => set({ selectedChapterId }),

      // Gamification & Progress
      streakCount: 0,
      lastActiveDate: null,
      dailyGoalCompleted: false,
      xp: 0,
      completedChapters: [],
      completedLessons: [],
      studyActivities: [],
      badges: ['first-step'],

      addXp: (amount) => {
        const currentProfile = get().profile;
        const newXp = get().xp + amount;
        
        // Unlock badges dynamically
        const currentBadges = [...get().badges];
        if (newXp >= 100 && !currentBadges.includes('hundred-club')) {
          currentBadges.push('hundred-club');
        }
        if (newXp >= 500 && !currentBadges.includes('super-student')) {
          currentBadges.push('super-student');
        }

        set({ xp: newXp, badges: currentBadges });
        
        if (currentProfile) {
          const updatedProfile = {
            ...currentProfile,
            xp: currentProfile.xp + amount,
          };
          
          // Also sync within profiles list
          const updatedProfiles = get().profiles.map((p) => 
            p.name === currentProfile.name ? updatedProfile : p
          );
          
          set({
            profile: updatedProfile,
            profiles: updatedProfiles,
          });
        }
      },

      completeChapter: (chapterId) => {
        const completed = get().completedChapters;
        if (!completed.includes(chapterId)) {
          get().addXp(50); // 50 XP for chapter completion
          
          const currentBadges = [...get().badges];
          if (completed.length + 1 >= 3 && !currentBadges.includes('chapter-champion')) {
            currentBadges.push('chapter-champion');
          }
          
          set({
            completedChapters: [...completed, chapterId],
            badges: currentBadges
          });
        }
      },

      toggleLessonCompleted: (lessonId) => {
        const lessons = get().completedLessons;
        if (lessons.includes(lessonId)) {
          set({ completedLessons: lessons.filter((id) => id !== lessonId) });
        } else {
          get().addXp(10); // 10 XP for completing a concept card lesson
          set({ completedLessons: [...lessons, lessonId] });
        }
      },

      incrementStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const lastActive = get().lastActiveDate;
        const currentStreak = get().streakCount;

        if (lastActive === today) {
          return; // Already active today
        }

        let newStreak = 1;
        if (lastActive) {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];
          
          if (lastActive === yesterdayStr) {
            newStreak = currentStreak + 1; // Consecutive days
          }
        }

        const currentBadges = [...get().badges];
        if (newStreak >= 3 && !currentBadges.includes('streak-enthusiast')) {
          currentBadges.push('streak-enthusiast');
        }
        if (newStreak >= 7 && !currentBadges.includes('streak-legend')) {
          currentBadges.push('streak-legend');
        }

        set({
          streakCount: newStreak,
          lastActiveDate: today,
          dailyGoalCompleted: true,
          badges: currentBadges
        });
        get().addXp(20); // 20 XP streak reward!
      },

      logStudyTime: (minutes, mcqsSolved) => {
        const today = new Date().toISOString().split('T')[0];
        const currentActivities = [...get().studyActivities];
        const idx = currentActivities.findIndex((a) => a.date === today);

        if (idx !== -1) {
          currentActivities[idx] = {
            date: today,
            minutes: currentActivities[idx].minutes + minutes,
            mcqsSolved: currentActivities[idx].mcqsSolved + mcqsSolved,
          };
        } else {
          currentActivities.push({
            date: today,
            minutes,
            mcqsSolved,
          });
        }

        // Auto trigger streak if they log time
        get().incrementStreak();
        get().addXp(minutes * 2 + mcqsSolved * 5); // XP gained from minutes + MCQs
        
        set({ studyActivities: currentActivities });
      },

      // Notes
      notes: {},
      saveNote: (chapterId, content) => {
        set((state) => ({
          notes: {
            ...state.notes,
            [chapterId]: content,
          },
        }));
      },

      // Bookmarks
      savedQuestions: [],
      saveQuestion: (id, question, answer, chapterId) => {
        const current = get().savedQuestions;
        if (!current.some((q) => q.id === id)) {
          set({
            savedQuestions: [...current, { id, question, answer, chapterId }],
          });
          get().addXp(5); // 5 XP for bookmarking questions
        }
      },
      removeQuestion: (id) => {
        set({
          savedQuestions: get().savedQuestions.filter((q) => q.id !== id),
        });
      },

      bookmarkedTopics: [],
      toggleBookmarkTopic: (id) => {
        const current = get().bookmarkedTopics;
        if (current.includes(id)) {
          set({ bookmarkedTopics: current.filter((t) => t !== id) });
        } else {
          set({ bookmarkedTopics: [...current, id] });
          get().addXp(5);
        }
      },

      // Revisions
      revisionTimeline: [],
      addRevisionTopic: (subjectName, chapterName, chapterId, summary, summaryBn) => {
        const today = new Date().toISOString().split('T')[0];
        const timeline = [...get().revisionTimeline];
        const idx = timeline.findIndex((day) => day.date === today);

        if (idx !== -1) {
          // If already inside list, only add topic if unique
          const topicExists = timeline[idx].topics.some((t) => t.chapterId === chapterId);
          if (!topicExists) {
            timeline[idx].topics.push({ subjectName, chapterName, chapterId });
          }
        } else {
          timeline.push({
            date: today,
            topics: [{ subjectName, chapterName, chapterId }],
            summary,
            summaryBn,
            completed: false,
          });
        }

        set({ revisionTimeline: timeline });
      },
    }),
    {
      name: 'shikhkhok-assistant-storage',
    }
  )
);
