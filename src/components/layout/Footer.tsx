'use client';

import React from 'react';
import { useFamily } from '@/context/FamilyContext';
import { Heart, TreeDeciduous, Lock, Settings } from 'lucide-react';

export function Footer() {
  const { config, isAdmin, openAdminLogin, openSettings } = useFamily();

  return (
    <footer className="bg-heritage-paper/80 border-t border-heritage-border py-8 text-center text-xs text-stone-600">
      <div className="max-w-5xl mx-auto px-4 space-y-4">
        <div className="flex items-center justify-center gap-2">
          <TreeDeciduous className="w-4 h-4 text-heritage-olive" />
          <span className="font-serif font-bold text-sm text-heritage-charcoal">
            {config.familyTitle}
          </span>
        </div>

        <p className="italic text-stone-500 max-w-md mx-auto">
          &ldquo;Merekam jejak silsilah, menjaga simpul silaturahmi, dan merawat kenangan leluhur untuk generasi penerus.&rdquo;
        </p>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-[11px] text-stone-500">
          <span>Daerah Asal: {config.originCity}</span>
          <span>•</span>
          <span>Sistem Arsip Silsilah Keluarga Digital</span>
          <span>•</span>
          <button
            onClick={openSettings}
            className="hover:text-heritage-charcoal underline"
          >
            Cadangan Data (JSON)
          </button>
          <span>•</span>
          {!isAdmin ? (
            <button
              onClick={openAdminLogin}
              className="hover:text-heritage-charcoal underline flex items-center gap-1"
            >
              <Lock className="w-3 h-3" />
              <span>Login Pengurus</span>
            </button>
          ) : (
            <span className="text-emerald-700 font-semibold">Mode Pengurus Aktif</span>
          )}
        </div>
      </div>
    </footer>
  );
}
