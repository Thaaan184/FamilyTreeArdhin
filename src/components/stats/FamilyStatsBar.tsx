'use client';

import React, { useMemo } from 'react';
import { useFamily } from '@/context/FamilyContext';
import { Users, Heart, MapPin, Sparkles, Filter, X } from 'lucide-react';

export function FamilyStatsBar() {
  const { members, filter, setFilter, resetFilter } = useFamily();

  const stats = useMemo(() => {
    const total = members.length;
    const living = members.filter(m => m.is_alive).length;
    const deceased = total - living;
    const generations = new Set(members.map(m => m.generation_level)).size;

    // City distribution
    const cityCounts: Record<string, number> = {};
    members.forEach(m => {
      if (m.city) {
        cityCounts[m.city] = (cityCounts[m.city] || 0) + 1;
      }
    });

    const topCities = Object.entries(cityCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);

    return { total, living, deceased, generations, topCities };
  }, [members]);

  const hasActiveFilters = filter.searchQuery !== '' || filter.selectedGeneration !== 'all';

  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-heritage-border p-4 shadow-warm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left Key Metric Badges */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs text-stone-700">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-heritage-oliveLight text-heritage-olive flex items-center justify-center font-serif font-bold text-sm">
              {stats.total}
            </span>
            <div>
              <div className="font-semibold text-stone-900">Total Anggota</div>
              <div className="text-[11px] text-stone-500">{stats.generations} Generasi Terdata</div>
            </div>
          </div>

          <div className="h-6 w-px bg-stone-200 hidden sm:block" />

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="font-medium">
                <strong>{stats.living}</strong> Masih Hidup
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-stone-400" />
              <span className="font-medium text-stone-600">
                <strong>{stats.deceased}</strong> Almarhum/ah
              </span>
            </div>
          </div>

          <div className="h-6 w-px bg-stone-200 hidden md:block" />

          {/* Cities Overview */}
          <div className="hidden lg:flex items-center gap-1.5 text-xs text-stone-600">
            <MapPin className="w-3.5 h-3.5 text-heritage-olive flex-shrink-0" />
            <span>Sebaran Domisili:</span>
            <div className="flex items-center gap-1">
              {stats.topCities.map(([cityName, count]) => (
                <span
                  key={cityName}
                  className="px-2 py-0.5 rounded-md bg-stone-100 text-[11px] font-medium text-stone-700"
                >
                  {cityName} ({count})
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Active Filters reset if any */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 text-xs bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
            <span className="text-amber-900 font-medium">Filter Aktif</span>
            {filter.searchQuery && (
              <span className="text-amber-800 text-[11px]">
                Cari: &ldquo;{filter.searchQuery}&rdquo;
              </span>
            )}
            <button
              onClick={resetFilter}
              className="p-0.5 text-amber-700 hover:text-amber-900 rounded"
              title="Hapus Filter"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
