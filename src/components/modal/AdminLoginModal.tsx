'use client';

import React, { useState } from 'react';
import { useFamily } from '@/context/FamilyContext';
import { X, Lock, Key, ShieldCheck, AlertCircle } from 'lucide-react';

export function AdminLoginModal() {
  const {
    isAdminLoginOpen,
    closeAdminLogin,
    loginAdmin,
    config,
  } = useFamily();

  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  if (!isAdminLoginOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pin.trim()) {
      setError('Masukkan PIN Pengurus');
      return;
    }

    const success = loginAdmin(pin.trim());
    if (success) {
      setError('');
      setPin('');
    } else {
      setError('PIN Pengurus salah. Silakan coba lagi.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-sm bg-white rounded-3xl border border-heritage-border shadow-warmLg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-6 bg-gradient-to-br from-heritage-paper to-[#FAF7F2] border-b border-heritage-border text-center relative">
          <button
            onClick={closeAdminLogin}
            className="absolute top-4 right-4 p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-200/50 rounded-full transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-12 h-12 rounded-2xl bg-heritage-oliveLight text-heritage-olive mx-auto flex items-center justify-center mb-3 shadow-sm border border-heritage-olive/20">
            <Lock className="w-6 h-6" />
          </div>

          <h3 className="font-serif text-lg font-bold text-heritage-charcoal">
            Akses Pengurus Trah
          </h3>
          <p className="text-xs text-stone-600 mt-1">
            Masukkan PIN pengurus untuk mengaktifkan mode edit dan kelola silsilah.
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleLogin} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-700 mb-1.5">
              PIN Pengurus
            </label>
            <div className="relative">
              <input
                type="password"
                autoFocus
                placeholder="Masukkan PIN (Default: 1945)"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError('');
                }}
                className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900 tracking-widest text-center"
              />
              <Key className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            </div>
            <p className="text-[11px] text-stone-400 mt-1.5 text-center">
              Petunjuk: PIN default adalah <strong className="text-stone-600 font-mono">1945</strong>
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-heritage-olive hover:bg-heritage-oliveDark text-white text-sm font-semibold rounded-xl shadow-warm transition-all flex items-center justify-center gap-2"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Buka Akses Pengurus</span>
          </button>
        </form>
      </div>
    </div>
  );
}
