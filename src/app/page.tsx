'use client';

import React from 'react';
import { useFamily } from '@/context/FamilyContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { FamilyStatsBar } from '@/components/stats/FamilyStatsBar';
import { FamilyTreeCanvas } from '@/components/tree/FamilyTreeCanvas';
import { BranchListView } from '@/components/branch/BranchListView';
import { MemberDetailModal } from '@/components/modal/MemberDetailModal';
import { MemberFormModal } from '@/components/modal/MemberFormModal';
import { AdminLoginModal } from '@/components/modal/AdminLoginModal';
import { SettingsModal } from '@/components/modal/SettingsModal';

export default function HomePage() {
  const { viewMode } = useFamily();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Family Summary Stats Bar */}
        <FamilyStatsBar />

        {/* Dual-Mode View Switcher Rendering */}
        <div className="transition-all duration-300">
          {viewMode === 'tree' ? (
            <section aria-label="Bagan Pohon Silsilah Interaktif">
              <FamilyTreeCanvas />
            </section>
          ) : (
            <section aria-label="Buku Trah Daftar Cabang">
              <BranchListView />
            </section>
          )}
        </div>
      </main>

      {/* Modals */}
      <MemberDetailModal />
      <MemberFormModal />
      <AdminLoginModal />
      <SettingsModal />

      {/* Footer */}
      <Footer />
    </div>
  );
}
