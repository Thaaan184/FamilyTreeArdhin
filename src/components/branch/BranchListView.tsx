'use client';

import React, { useState, useMemo } from 'react';
import { useFamily } from '@/context/FamilyContext';
import { Member } from '@/types/family';
import { calculateAge, formatDateIndo } from '@/lib/familyHelpers';
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Phone,
  MessageCircle,
  Heart,
  Users,
  Award,
  BookOpen,
  Calendar,
  Sparkles,
  ExternalLink,
  Edit,
  Plus
} from 'lucide-react';

export function BranchListView() {
  const {
    members,
    relationships,
    marriages,
    config,
    filter,
    selectMember,
    openEditMember,
    openAddMember,
    isAdmin,
  } = useFamily();

  // Accordion open states for branches
  const [openBranches, setOpenBranches] = useState<Record<string, boolean>>({
    'sesepuh': true,
    'cabang-1': true,
    'cabang-2': true,
    'cabang-3': true,
  });

  const toggleBranch = (key: string) => {
    setOpenBranches(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAll = (open: boolean) => {
    setOpenBranches({
      'sesepuh': open,
      'cabang-1': open,
      'cabang-2': open,
      'cabang-3': open,
    });
  };

  // Group members into Gen 1 and Gen 2 branches
  const gen1Members = useMemo(() => {
    return members.filter(m => m.generation_level === 1);
  }, [members]);

  const branchesData = useMemo(() => {
    // Find all Gen 2 biological children
    const gen2Children = members.filter(m => 
      m.generation_level === 2 && 
      relationships.some(r => r.child_id === m.id && gen1Members.some(g1 => g1.id === r.parent_id))
    ).sort((a, b) => (a.order_in_generation || 0) - (b.order_in_generation || 0));

    // Fallback if no explicit relationships defined yet:
    const primaryChildren = gen2Children.length > 0 
      ? gen2Children 
      : members.filter(m => m.generation_level === 2 && !m.nickname?.toLowerCase().includes('menantu'));

    return primaryChildren.map((child, idx) => {
      // Find spouse
      const marriage = marriages.find(m => m.spouse1_id === child.id || m.spouse2_id === child.id);
      const spouseId = marriage ? (marriage.spouse1_id === child.id ? marriage.spouse2_id : marriage.spouse1_id) : undefined;
      const spouse = spouseId ? members.find(m => m.id === spouseId) : undefined;

      // Find children (Gen 3)
      const childIds = relationships
        .filter(r => r.parent_id === child.id || (spouseId && r.parent_id === spouseId))
        .map(r => r.child_id);
      const uniqueChildIds = Array.from(new Set(childIds));
      const grandchildren = uniqueChildIds
        .map(id => members.find(m => m.id === id))
        .filter((m): m is Member => !!m && m.generation_level === 3)
        .sort((a, b) => (a.birth_date || '').localeCompare(b.birth_date || ''));

      const branchKey = `cabang-${idx + 1}`;
      const branchTitle = `Cabang Anak ke-${idx + 1}: ${child.full_name}`;

      return {
        key: branchKey,
        index: idx + 1,
        title: branchTitle,
        child,
        spouse,
        marriage,
        grandchildren
      };
    });
  }, [members, relationships, marriages, gen1Members]);

  // Search filtering
  const query = filter.searchQuery.toLowerCase().trim();

  const isMatched = (m: Member) => {
    if (!query) return true;
    return (
      m.full_name.toLowerCase().includes(query) ||
      Boolean(m.nickname && m.nickname.toLowerCase().includes(query)) ||
      Boolean(m.city && m.city.toLowerCase().includes(query)) ||
      Boolean(m.occupation && m.occupation.toLowerCase().includes(query)) ||
      Boolean(m.birth_place && m.birth_place.toLowerCase().includes(query))
    );
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Top Header & Fast Toggles */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/80 backdrop-blur-sm p-4 sm:p-5 rounded-2xl border border-heritage-border shadow-warm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-heritage-oliveLight text-heritage-olive flex items-center justify-center flex-shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-heritage-charcoal">
              Buku Trah & Silsilah Cabang
            </h2>
            <p className="text-xs sm:text-sm text-stone-600">
              Format daftar berurutan untuk kenyamanan membaca sanak keluarga & sesepuh.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => toggleAll(true)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
          >
            Buka Semua
          </button>
          <button
            onClick={() => toggleAll(false)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
          >
            Tutup Semua
          </button>
          {isAdmin && (
            <button
              onClick={() => openAddMember()}
              className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-heritage-olive hover:bg-heritage-oliveDark text-white transition-colors shadow-sm ml-2"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah Data</span>
            </button>
          )}
        </div>
      </div>

      {/* ======================================================== */}
      {/* SECTION 1: SESEPUH / GENERASI 1                          */}
      {/* ======================================================== */}
      <div className="bg-heritage-cardWarm rounded-2xl border-2 border-amber-800/30 shadow-warm overflow-hidden transition-all">
        <button
          onClick={() => toggleBranch('sesepuh')}
          className="w-full flex items-center justify-between p-4 sm:p-5 bg-gradient-to-r from-amber-100/70 via-amber-50/50 to-transparent text-left border-b border-amber-800/20"
        >
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-full bg-amber-800 text-white font-serif font-bold text-sm flex items-center justify-center shadow-sm">
              I
            </span>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-900 bg-amber-200/70 px-2 py-0.5 rounded-full border border-amber-300">
                {config.generationTerms[0] || 'Generasi 1 (Sesepuh)'}
              </span>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-amber-950 mt-1">
                Sesepuh & Perintis Trah
              </h3>
            </div>
          </div>
          <div className="text-amber-900 p-1">
            {openBranches['sesepuh'] ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </button>

        {openBranches['sesepuh'] && (
          <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {gen1Members.map(member => (
              <MemberBookCard
                key={member.id}
                member={member}
                roleLabel={member.gender === 'M' ? 'Kakek / Sesepuh Trah' : 'Nenek / Mbah Putri'}
                onSelect={() => selectMember(member.id)}
                onEdit={() => openEditMember(member)}
                isAdmin={isAdmin}
                showContact={!config.contactPrivacy}
              />
            ))}
          </div>
        )}
      </div>

      {/* ======================================================== */}
      {/* SECTION 2: CABANG GENERASI 2 & CUCU-CUCU                */}
      {/* ======================================================== */}
      <div className="space-y-6">
        <div className="flex items-center gap-2 px-2">
          <span className="h-px bg-heritage-border flex-1" />
          <span className="text-xs font-bold uppercase tracking-widest text-heritage-terracotta bg-heritage-paper px-3 py-1 rounded-full border border-heritage-border">
            Daftar Cabang Keturunan (Anak & Cucu)
          </span>
          <span className="h-px bg-heritage-border flex-1" />
        </div>

        {branchesData.map(branch => {
          const isOpen = openBranches[branch.key] ?? true;

          return (
            <div
              key={branch.key}
              className="bg-white rounded-2xl border border-heritage-border shadow-warm overflow-hidden transition-all"
            >
              {/* Branch Header */}
              <button
                onClick={() => toggleBranch(branch.key)}
                className="w-full flex items-center justify-between p-4 sm:p-5 bg-gradient-to-r from-heritage-paper/80 via-white to-transparent text-left border-b border-heritage-border hover:bg-stone-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-heritage-olive text-white font-serif font-bold text-sm flex items-center justify-center shadow-sm">
                    {branch.index}
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-heritage-olive bg-heritage-oliveLight px-2.5 py-0.5 rounded-full border border-heritage-olive/30">
                        Cabang {branch.index}
                      </span>
                      <span className="text-xs text-stone-500 font-medium">
                        • {branch.grandchildren.length} Cucu
                      </span>
                    </div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-heritage-charcoal mt-1">
                      {branch.child.full_name} {branch.spouse ? `& ${branch.spouse.full_name}` : ''}
                    </h3>
                  </div>
                </div>

                <div className="text-stone-600 p-1">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isOpen && (
                <div className="p-4 sm:p-6 space-y-6">
                  {/* Gen 2: Parents Section */}
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <Heart className="w-4 h-4 text-amber-700" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                        Orang Tua / Pasangan (Generasi 2)
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Child Member Card */}
                      <MemberBookCard
                        member={branch.child}
                        roleLabel={`Anak ke-${branch.index} (Trah Utama)`}
                        onSelect={() => selectMember(branch.child.id)}
                        onEdit={() => openEditMember(branch.child)}
                        isAdmin={isAdmin}
                        showContact={!config.contactPrivacy}
                      />

                      {/* Spouse Card */}
                      {branch.spouse ? (
                        <MemberBookCard
                          member={branch.spouse}
                          roleLabel={`Menantu (Pasangan Anak ke-${branch.index})`}
                          onSelect={() => selectMember(branch.spouse!.id)}
                          onEdit={() => openEditMember(branch.spouse!)}
                          isAdmin={isAdmin}
                          showContact={!config.contactPrivacy}
                        />
                      ) : (
                        <div className="border border-dashed border-heritage-border rounded-xl p-4 flex items-center justify-center text-xs text-stone-400 bg-stone-50/50">
                          Belum ada data pasangan
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Gen 3: Grandchildren Section */}
                  <div className="pt-4 border-t border-heritage-border/70">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-heritage-olive" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700">
                          Keturunan Cucu ({branch.grandchildren.length} Orang)
                        </h4>
                      </div>
                    </div>

                    {branch.grandchildren.length > 0 ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {branch.grandchildren.map((cucu, cIdx) => (
                          <MemberBookCard
                            key={cucu.id}
                            member={cucu}
                            roleLabel={`Cucu ke-${cIdx + 1} (Cabang ${branch.index})`}
                            onSelect={() => selectMember(cucu.id)}
                            onEdit={() => openEditMember(cucu)}
                            isAdmin={isAdmin}
                            showContact={!config.contactPrivacy}
                          />
                        ))}
                      </div>
                    ) : (
                      <div className="border border-dashed border-heritage-border rounded-xl p-6 text-center text-xs text-stone-500 bg-stone-50/60">
                        Belum ada catatan data cucu untuk cabang ini.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Senior-Friendly Card Component with Large, High-Contrast Typography
interface MemberBookCardProps {
  member: Member;
  roleLabel: string;
  onSelect: () => void;
  onEdit: () => void;
  isAdmin: boolean;
  showContact: boolean;
}

function MemberBookCard({
  member,
  roleLabel,
  onSelect,
  onEdit,
  isAdmin,
  showContact,
}: MemberBookCardProps) {
  const { age, isPassed } = calculateAge(member.birth_date, member.death_date);

  const getWaLink = (phone?: string) => {
    if (!phone) return null;
    let clean = phone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) clean = '62' + clean.slice(1);
    return `https://wa.me/${clean}`;
  };

  const waLink = getWaLink(member.phone);

  return (
    <div
      onClick={onSelect}
      className="group relative bg-[#FCFAF6] hover:bg-white p-4 rounded-xl border border-heritage-border hover:border-heritage-borderDark hover:shadow-warm transition-all duration-200 cursor-pointer"
    >
      <div className="flex items-start gap-3.5">
        {/* Photo Avatar */}
        <div className="relative flex-shrink-0">
          <img
            src={member.photo_url || (member.gender === 'F' ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120' : 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120')}
            alt={member.full_name}
            className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-2 shadow-sm ${
              !member.is_alive
                ? 'border-stone-400 grayscale contrast-125'
                : 'border-heritage-border'
            }`}
          />
          <span
            className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full text-[10px] font-bold border flex items-center justify-center ${
              member.gender === 'M'
                ? 'bg-blue-100 border-blue-400 text-blue-900'
                : 'bg-rose-100 border-rose-400 text-rose-900'
            }`}
          >
            {member.gender === 'M' ? 'L' : 'P'}
          </span>
        </div>

        {/* Info Block */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[11px] font-bold text-heritage-terracotta bg-heritage-terracottaLight px-2 py-0.5 rounded-md border border-heritage-terracotta/20">
              {roleLabel}
            </span>

            {member.is_alive ? (
              <span className="text-[11px] font-medium text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300/60 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                Hidup
              </span>
            ) : (
              <span className="text-[11px] font-medium text-stone-700 bg-stone-100 px-2 py-0.5 rounded-full border border-stone-300">
                Almarhum/ah
              </span>
            )}
          </div>

          <div>
            {member.nickname && (
              <p className="text-xs font-semibold text-stone-500">
                Panggilan: &ldquo;{member.nickname}&rdquo;
              </p>
            )}
            <h4 className="font-serif text-base sm:text-lg font-bold text-heritage-charcoal group-hover:text-heritage-olive transition-colors leading-tight">
              {member.full_name}
            </h4>
          </div>

          {/* Details metadata */}
          <div className="text-xs text-stone-600 space-y-0.5 pt-0.5">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-stone-400 flex-shrink-0" />
              <span>
                Lahir: {formatDateIndo(member.birth_date)}
                {member.death_date && ` • Wafat: ${formatDateIndo(member.death_date)}`}
                {age !== null && (
                  <span className="text-stone-500 font-medium ml-1">
                    ({age} tahun{isPassed ? ' wafat' : ''})
                  </span>
                )}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-heritage-olive flex-shrink-0" />
              <span>Domisili: <strong className="text-stone-800">{member.city || '-'}</strong></span>
            </div>

            {member.occupation && (
              <div className="text-[11px] text-stone-500 italic truncate">
                Profesi: {member.occupation}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Action / WhatsApp bar */}
      <div
        onClick={e => e.stopPropagation()}
        className="mt-3 pt-2.5 border-t border-heritage-border/70 flex items-center justify-between gap-2"
      >
        <button
          onClick={onSelect}
          className="text-xs font-semibold text-heritage-olive hover:text-heritage-oliveDark flex items-center gap-1 hover:underline"
        >
          <span>Buka Profil Lengkap</span>
          <ExternalLink className="w-3 h-3" />
        </button>

        <div className="flex items-center gap-1.5">
          {showContact && waLink && member.is_alive && (
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 rounded-lg transition-colors shadow-2xs"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
              <span>WhatsApp</span>
            </a>
          )}

          {isAdmin && (
            <button
              onClick={onEdit}
              className="p-1 text-stone-500 hover:text-stone-800 hover:bg-stone-100 rounded-md transition-colors"
              title="Edit Data Anggota"
            >
              <Edit className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
