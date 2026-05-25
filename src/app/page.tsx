'use client';

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { LoginScreen } from '../features/auth/LoginScreen';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { DashboardScreen } from '../features/dashboard/DashboardScreen';
import { SubjectScreen } from '../features/subject/SubjectScreen';
import { LearningScreen } from '../features/learning/LearningScreen';
import { ChatScreen } from '../features/chat/ChatScreen';
import { RevisionScreen } from '../features/revision/RevisionScreen';

type ActiveTab = 'dashboard' | 'subject' | 'revision' | 'learning' | 'analytics';

export default function Home() {
  const { profile } = useStore();
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch between server-side default state and client-side persisted state
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="animate-spin rounded-full h-8 w-8 border-4 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  // 1. If not logged in, show Onboarding Screen (with Account Switcher)
  if (!profile) {
    return <LoginScreen />;
  }

  const language = profile.language;

  // 2. Render main platform dashboard layout centered around AI Tutor Chat GPT workspace
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50 dark:bg-slate-950 font-sans">
      {/* Responsive Navigation Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Navigation Toolbar */}
        <Navbar />

        {/* Main interactive window viewport */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <ChatScreen
                key="chat-workspace"
                language={language}
              />
            )}

            {activeTab === 'subject' && (
              <SubjectScreen
                key="subject"
                language={language}
                setActiveTab={setActiveTab as any}
              />
            )}

            {activeTab === 'learning' && (
              <LearningScreen
                key="learning"
                language={language}
                setActiveTab={setActiveTab as any}
                openChatTab={() => setActiveTab('dashboard')}
              />
            )}

            {activeTab === 'revision' && (
              <RevisionScreen
                key="revision"
                language={language}
                setActiveTab={setActiveTab as any}
              />
            )}

            {activeTab === 'analytics' && (
              <DashboardScreen
                key="analytics"
                language={language}
                setActiveTab={setActiveTab as any}
              />
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
