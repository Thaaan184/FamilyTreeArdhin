'use client';

import React from 'react';
import { useFamily } from '@/context/FamilyContext';
import { getMemberRelatives, calculateAge, formatDateIndo } from '@/lib/familyHelpers';
import {
  X,
  MapPin,
  Phone,
  MessageCircle,
  Heart,
  Users,
  Calendar,
  Briefcase,
  GraduationCap,
  Sparkles,
  Edit,
  Trash2,
  UserPlus,
  Compass,
  FileText,
  Share2,
  BookOpen
} from 'lucide-react';

export function MemberDetailModal() {
  const {
    selectedMember,
    members,
    relationships,
    marriages,
    config,
    selectMember,
    openEditMember,
    openAddMember,
    deleteMember,
    closeModals,
    isAdmin,
  } = useFamily();

  if (!selectedMember) return null;

  const relatives = getMemberRelatives(
    selectedMember.id,
    members,
    relationships,
    marriages
  );

  const { age, isPassed } = calculateAge(
    selectedMember.birth_date,
    selectedMember.death_date
  );

  const getWaLink = (phone?: string) => {
    if (!phone) return null;
    let clean = phone.replace(/[^0-9]/g, '');
    if (clean.startsWith('0')) clean = '62' + clean.slice(1);
    return `https://wa.me/${clean}`;
  };

  const waLink = getWaLink(selectedMember.phone);

  const handleDelete = async () => {
    if (
      window.confirm(
        `Apakah Anda yakin ingin menghapus data "${selectedMember.full_name}" dari silsilah? Tindakan ini tidak dapat dibatalkan.`
      )
    ) {
      await deleteMember(selectedMember.id);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FCFAF6] rounded-3xl border-2 border-heritage-border shadow-warmLg"
        style={{
          backgroundImage: 'radial-gradient(#E6DEC8 0.75px, transparent 0.75px)',
          backgroundSize: '16px 16px',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Ornate Header Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b border-heritage-border">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-heritage-terracotta" />
            <span className="font-serif text-sm font-bold tracking-wider text-heritage-charcoal uppercase">
              Lembar Arsip Silsilah Keluarga
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                onClick={() => openEditMember(selectedMember)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-heritage-olive hover:text-white hover:bg-heritage-olive rounded-lg border border-heritage-olive/40 transition-colors"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>Edit Data</span>
              </button>
            )}

            <button
              onClick={closeModals}
              className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Header Profile Section */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 border-b border-heritage-border">
            {/* Avatar with Ornate Frame */}
            <div className="relative flex-shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full p-1.5 bg-gradient-to-tr from-amber-600 via-stone-300 to-amber-200 shadow-md">
                <img
                  src={
                    selectedMember.photo_url ||
                    (selectedMember.gender === 'F'
                      ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200'
                      : 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200')
                  }
                  alt={selectedMember.full_name}
                  className={`w-full h-full rounded-full object-cover border-2 border-white ${
                    !selectedMember.is_alive
                      ? 'grayscale contrast-125'
                      : ''
                  }`}
                />
              </div>
              <span
                className={`absolute bottom-0 right-1 px-2 py-0.5 rounded-full text-[10px] font-bold border shadow-sm ${
                  selectedMember.gender === 'M'
                    ? 'bg-blue-100 border-blue-400 text-blue-900'
                    : 'bg-rose-100 border-rose-400 text-rose-900'
                }`}
              >
                {selectedMember.gender === 'M' ? 'Laki-laki' : 'Perempuan'}
              </span>
            </div>

            {/* Names and Status */}
            <div className="text-center sm:text-left space-y-1.5 flex-1">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-heritage-olive bg-heritage-oliveLight px-2.5 py-0.5 rounded-full border border-heritage-olive/30">
                  {config.generationTerms[selectedMember.generation_level - 1] ||
                    `Generasi ${selectedMember.generation_level}`}
                </span>

                {selectedMember.is_alive ? (
                  <span className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
                    <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
                    Masih Hidup
                  </span>
                ) : (
                  <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 border border-stone-300">
                    Almarhum/Almarhumah
                  </span>
                )}
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-heritage-charcoal">
                {selectedMember.full_name}
              </h2>

              {selectedMember.nickname && (
                <div className="text-sm font-medium text-heritage-terracotta">
                  Nama Panggilan: &ldquo;{selectedMember.nickname}&rdquo;
                </div>
              )}

              {/* Birth & Passing date chips */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-xs text-stone-600 pt-1">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-stone-400" />
                  <span>
                    Lahir: {selectedMember.birth_place || '-'},{' '}
                    {formatDateIndo(selectedMember.birth_date)}
                  </span>
                </div>
                {selectedMember.death_date && (
                  <div className="flex items-center gap-1.5 text-stone-700">
                    <span className="font-semibold">• Wafat:</span>
                    <span>{formatDateIndo(selectedMember.death_date)}</span>
                  </div>
                )}
                {age !== null && (
                  <span className="font-bold text-stone-700">
                    ({age} tahun{isPassed ? ' wafat' : ''})
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Silsilah & Hubungan Keluarga (Clickable Links) */}
          <div className="space-y-4 bg-white p-5 rounded-2xl border border-heritage-border shadow-warm">
            <h3 className="font-serif text-base font-bold text-heritage-charcoal flex items-center gap-2 border-b border-heritage-border pb-2">
              <Users className="w-4 h-4 text-heritage-olive" />
              <span>Simpul Keluarga & Kekerabatan</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              {/* Orang Tua (Ayah & Ibu) */}
              <div className="space-y-1.5">
                <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">
                  Orang Tua:
                </span>
                {relatives.parents.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {relatives.parents.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => selectMember(p.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-heritage-paper hover:bg-amber-100/80 text-heritage-charcoal border border-heritage-border transition-colors group font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-heritage-terracotta" />
                        <span className="group-hover:text-heritage-terracotta underline">
                          {p.gender === 'M' ? 'Ayah: ' : 'Ibu: '}
                          {p.full_name}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-stone-400 italic">
                    {selectedMember.generation_level === 1
                      ? 'Sesepuh / Generasi Pertama'
                      : 'Data orang tua belum tertaut'}
                  </p>
                )}
              </div>

              {/* Pasangan (Suami / Istri) */}
              <div className="space-y-1.5">
                <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">
                  Pasangan (Suami / Istri):
                </span>
                {relatives.spouses.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {relatives.spouses.map(({ member: sp, marriage }) => (
                      <button
                        key={sp.id}
                        onClick={() => selectMember(sp.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-950 border border-amber-300 transition-colors group font-medium"
                      >
                        <Heart className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
                        <span className="group-hover:text-amber-800 underline">
                          {sp.full_name}
                        </span>
                        {marriage.marriage_date && (
                          <span className="text-[10px] text-stone-500">
                            (Nikah: {marriage.marriage_date.substring(0, 4)})
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-stone-400 italic">Belum ada data pasangan</p>
                )}
              </div>

              {/* Daftar Anak */}
              <div className="space-y-1.5 md:col-span-2">
                <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">
                  Daftar Keturunan / Anak ({relatives.children.length}):
                </span>
                {relatives.children.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {relatives.children.map((child, cIdx) => (
                      <button
                        key={child.id}
                        onClick={() => selectMember(child.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-heritage-oliveLight hover:bg-emerald-100 text-heritage-oliveDark border border-heritage-olive/30 transition-colors group font-medium"
                      >
                        <span className="w-4 h-4 rounded-full bg-heritage-olive text-white text-[10px] flex items-center justify-center font-bold">
                          {cIdx + 1}
                        </span>
                        <span className="group-hover:text-heritage-olive underline">
                          {child.full_name}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-stone-400 italic">Belum ada data anak terdaftar</p>
                )}
              </div>

              {/* Saudara Kandung */}
              {relatives.siblings.length > 0 && (
                <div className="space-y-1.5 md:col-span-2 pt-2 border-t border-stone-100">
                  <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">
                    Saudara Kandung ({relatives.siblings.length}):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {relatives.siblings.map((sib) => (
                      <button
                        key={sib.id}
                        onClick={() => selectMember(sib.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200 transition-colors text-xs font-medium"
                      >
                        <span>{sib.full_name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Riwayat Hidup & Catatan Kenangan */}
          {selectedMember.bio && (
            <div className="bg-white p-5 rounded-2xl border border-heritage-border shadow-warm space-y-2">
              <h3 className="font-serif text-base font-bold text-heritage-charcoal flex items-center gap-2 border-b border-heritage-border pb-2">
                <FileText className="w-4 h-4 text-heritage-terracotta" />
                <span>Riwayat Hidup & Catatan Kenangan</span>
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed whitespace-pre-line">
                {selectedMember.bio}
              </p>
              {selectedMember.notes && (
                <div className="mt-3 p-3 bg-amber-50/70 border border-amber-200/80 rounded-xl text-xs text-amber-900 italic">
                  <strong>Pesan / Catatan:</strong> {selectedMember.notes}
                </div>
              )}
            </div>
          )}

          {/* Lokasi & Kontak Section */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Lokasi & Profesi */}
            <div className="bg-white p-4 rounded-xl border border-heritage-border shadow-warm text-xs space-y-2">
              <div className="flex items-center gap-2 text-stone-700">
                <MapPin className="w-4 h-4 text-heritage-olive flex-shrink-0" />
                <span>
                  Kota Domisili: <strong>{selectedMember.city || '-'}</strong>
                </span>
              </div>
              {selectedMember.occupation && (
                <div className="flex items-center gap-2 text-stone-700">
                  <Briefcase className="w-4 h-4 text-stone-400 flex-shrink-0" />
                  <span>Profesi: {selectedMember.occupation}</span>
                </div>
              )}
              {selectedMember.education && (
                <div className="flex items-center gap-2 text-stone-700">
                  <GraduationCap className="w-4 h-4 text-stone-400 flex-shrink-0" />
                  <span>Pendidikan: {selectedMember.education}</span>
                </div>
              )}
            </div>

            {/* Kontak / WhatsApp */}
            <div className="bg-white p-4 rounded-xl border border-heritage-border shadow-warm text-xs flex flex-col justify-between gap-3">
              <div>
                <span className="font-bold text-stone-500 uppercase tracking-wider text-[10px]">
                  Kontak Narahubung:
                </span>
                <p className="text-sm font-semibold text-stone-800 mt-1">
                  {!config.contactPrivacy && selectedMember.phone
                    ? selectedMember.phone
                    : selectedMember.phone
                    ? 'Kontak Dilindungi Privasi'
                    : 'Belum ada nomor telepon'}
                </p>
              </div>

              {!config.contactPrivacy && waLink && selectedMember.is_alive && (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl shadow-sm transition-colors text-xs"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Hubungi via WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Admin Management Toolbar */}
          {isAdmin && (
            <div className="p-4 bg-stone-100 rounded-2xl border border-stone-300 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    openAddMember({
                      generation_level: selectedMember.generation_level + 1,
                      city: selectedMember.city,
                    })
                  }
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-white hover:bg-stone-50 text-heritage-charcoal border border-stone-300 rounded-lg text-xs font-semibold shadow-2xs"
                >
                  <UserPlus className="w-3.5 h-3.5 text-heritage-olive" />
                  <span>Tambah Anak</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditMember(selectedMember)}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-heritage-olive hover:bg-heritage-oliveDark text-white rounded-lg text-xs font-semibold shadow-2xs"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Ubah Data</span>
                </button>
                <button
                  onClick={handleDelete}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-300 rounded-lg text-xs font-semibold shadow-2xs"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus Data</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
