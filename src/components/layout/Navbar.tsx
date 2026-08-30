'use client';

import React from 'react';
import { useFamily } from '@/context/FamilyContext';
import {
  GitFork,
  BookOpen,
  Search,
  X,
  Lock,
  Unlock,
  Settings,
  Plus,
  Compass,
  TreeDeciduous,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

export function Navbar() {
  const {
    config,
    viewMode,
    setViewMode,
    filter,
    setSearchQuery,
    isAdmin,
    openAdminLogin,
    logoutAdmin,
    openSettings,
    openAddMember,
    members,
  } = useFamily();

  return (
    <header className="sticky top-0 z-40 bg-[#FCFAF6]/95 backdrop-blur-md border-b border-heritage-border shadow-warm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between py-3.5 gap-3.5">
          {/* Brand & Family Title */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-heritage-olive to-heritage-oliveDark text-white flex items-center justify-center shadow-warm flex-shrink-0 border border-amber-900/20">
                <TreeDeciduous className="w-6 h-6 text-amber-100" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-lg sm:text-xl font-bold tracking-tight text-heritage-charcoal">
                    {config.familyTitle}
                  </h1>
                  {isAdmin && (
                    <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-amber-900 bg-amber-100/90 px-2 py-0.5 rounded-full border border-amber-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-ping" />
                      Mode Pengurus
                    </span>
                  )}
                </div>
                <p className="text-xs text-stone-600 line-clamp-1 max-w-lg">
                  {config.familySubtitle}
                </p>
              </div>
            </div>

            {/* Mobile Admin Trigger */}
            <div className="md:hidden flex items-center gap-1.5">
              {isAdmin ? (
                <button
                  onClick={openSettings}
                  className="p-2 text-stone-600 hover:bg-stone-100 rounded-xl"
                  title="Pengaturan"
                >
                  <Settings className="w-5 h-5" />
                </button>
              ) : (
                <button
                  onClick={openAdminLogin}
                  className="p-2 text-stone-600 hover:bg-stone-100 rounded-xl"
                  title="Login Pengurus"
                >
                  <Lock className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Controls: Search, View Mode Switcher, & Admin Actions */}
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-2.5">
            {/* Live Search Input */}
            <div className="relative flex-1 sm:w-60 md:w-64">
              <input
                type="text"
                placeholder="Cari nama, kota, atau profesi..."
                value={filter.searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-1.5 text-xs rounded-xl border border-heritage-border bg-white text-stone-900 placeholder:text-stone-400 focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive shadow-2xs"
              />
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-2.5" />
              {filter.searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="p-1 text-stone-400 hover:text-stone-600 absolute right-2 top-1.5"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            {/* DUAL-MODE TOGGLE SWITCHER */}
            <div className="flex items-center p-1 bg-stone-200/70 rounded-xl border border-heritage-border shadow-inner">
              <button
                onClick={() => setViewMode('tree')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  viewMode === 'tree'
                    ? 'bg-white text-heritage-charcoal shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <GitFork className="w-3.5 h-3.5 text-heritage-olive" />
                <span>Pohon Silsilah</span>
              </button>

              <button
                onClick={() => setViewMode('branch')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 ${
                  viewMode === 'branch'
                    ? 'bg-white text-heritage-charcoal shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 text-heritage-terracotta" />
                <span>Buku Trah</span>
              </button>
            </div>

            {/* Admin Management Group */}
            <div className="hidden md:flex items-center gap-2 border-l border-heritage-border pl-2.5">
              {isAdmin ? (
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openAddMember()}
                    className="flex items-center gap-1 px-3 py-1.5 bg-heritage-olive hover:bg-heritage-oliveDark text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Data</span>
                  </button>

                  <button
                    onClick={openSettings}
                    className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-xl transition-colors"
                    title="Pengaturan Trah"
                  >
                    <Settings className="w-4 h-4" />
                  </button>

                  <button
                    onClick={logoutAdmin}
                    className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors"
                    title="Keluar dari Mode Pengurus"
                  >
                    <Unlock className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <button
                    onClick={openSettings}
                    className="p-1.5 text-stone-500 hover:text-stone-800 hover:bg-stone-100 rounded-xl transition-colors"
                    title="Pengaturan & Backup Data"
                  >
                    <Settings className="w-4 h-4" />
                  </button>

                  <button
                    onClick={openAdminLogin}
                    className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:text-stone-900 hover:bg-stone-100 rounded-xl border border-heritage-border/80 transition-colors"
                  >
                    <Lock className="w-3 h-3 text-stone-500" />
                    <span>Login Pengurus</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
