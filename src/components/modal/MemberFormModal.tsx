'use client';

import React, { useState, useEffect } from 'react';
import { useFamily } from '@/context/FamilyContext';
import { Member, Gender } from '@/types/family';
import { X, Save, User, Image, Heart, Users, MapPin, Calendar, Briefcase, FileText, Upload, Loader2 } from 'lucide-react';
import { uploadAvatarImage, isSupabaseConfigured } from '@/lib/supabaseClient';


const PRESET_AVATARS = [
  { label: 'Sesepuh Laki-laki', url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80', gender: 'M' },
  { label: 'Sesepuh Perempuan', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80', gender: 'F' },
  { label: 'Pria Dewasa 1', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80', gender: 'M' },
  { label: 'Wanita Dewasa 1', url: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80', gender: 'F' },
  { label: 'Pria Dewasa 2', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80', gender: 'M' },
  { label: 'Wanita Dewasa 2', url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80', gender: 'F' },
  { label: 'Pria Muda 1', url: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80', gender: 'M' },
  { label: 'Wanita Muda 1', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80', gender: 'F' },
  { label: 'Pria Muda 2', url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80', gender: 'M' },
  { label: 'Wanita Muda 2', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80', gender: 'F' },
];

export function MemberFormModal() {
  const {
    editingMember,
    isAddingMember,
    addMemberInitialData,
    members,
    relationships,
    marriages,
    config,
    saveMember,
    closeModals,
  } = useFamily();

  const isOpen = isAddingMember || !!editingMember;

  const [formData, setFormData] = useState({
    id: '',
    full_name: '',
    nickname: '',
    gender: 'M' as Gender,
    generation_level: 3,
    birth_date: '',
    birth_place: '',
    is_alive: true,
    death_date: '',
    photo_url: '',
    bio: '',
    phone: '',
    city: '',
    occupation: '',
    education: '',
    notes: '',
    branch_name: '',
    parent1_id: '',
    parent2_id: '',
    spouse_id: '',
    marriage_date: '',
  });

  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);
  const [photoUploadError, setPhotoUploadError] = useState('');

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setPhotoUploadError('Ukuran file maksimal 5MB');
      return;
    }

    setIsUploadingPhoto(true);
    setPhotoUploadError('');

    const res = await uploadAvatarImage(file);
    if (res.url) {
      setFormData((prev) => ({ ...prev, photo_url: res.url! }));
    } else {
      setPhotoUploadError(res.error || 'Gagal mengunggah foto');
    }
    setIsUploadingPhoto(false);
  };


  useEffect(() => {
    if (editingMember) {
      // Find current parents
      const parents = relationships
        .filter((r) => r.child_id === editingMember.id)
        .map((r) => r.parent_id);

      // Find current spouse
      const marriage = marriages.find(
        (m) => m.spouse1_id === editingMember.id || m.spouse2_id === editingMember.id
      );
      const spouseId = marriage
        ? marriage.spouse1_id === editingMember.id
          ? marriage.spouse2_id
          : marriage.spouse1_id
        : '';

      setFormData({
        id: editingMember.id,
        full_name: editingMember.full_name || '',
        nickname: editingMember.nickname || '',
        gender: editingMember.gender || 'M',
        generation_level: editingMember.generation_level || 3,
        birth_date: editingMember.birth_date || '',
        birth_place: editingMember.birth_place || '',
        is_alive: editingMember.is_alive ?? true,
        death_date: editingMember.death_date || '',
        photo_url: editingMember.photo_url || '',
        bio: editingMember.bio || '',
        phone: editingMember.phone || '',
        city: editingMember.city || '',
        occupation: editingMember.occupation || '',
        education: editingMember.education || '',
        notes: editingMember.notes || '',
        branch_name: editingMember.branch_name || '',
        parent1_id: parents[0] || '',
        parent2_id: parents[1] || '',
        spouse_id: spouseId || '',
        marriage_date: marriage?.marriage_date || '',
      });
    } else if (isAddingMember) {
      setFormData({
        id: '',
        full_name: '',
        nickname: '',
        gender: 'M',
        generation_level: addMemberInitialData?.generation_level || 3,
        birth_date: '',
        birth_place: config.originCity || 'Yogyakarta',
        is_alive: true,
        death_date: '',
        photo_url: PRESET_AVATARS[6].url,
        bio: '',
        phone: '',
        city: addMemberInitialData?.city || config.originCity || 'Jakarta',
        occupation: '',
        education: '',
        notes: '',
        branch_name: addMemberInitialData?.branch_name || '',
        parent1_id: '',
        parent2_id: '',
        spouse_id: '',
        marriage_date: '',
      });
    }
  }, [editingMember, isAddingMember, addMemberInitialData, relationships, marriages, config]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.full_name.trim()) {
      setErrorMsg('Nama lengkap wajib diisi.');
      return;
    }

    try {
      setIsSubmitting(true);
      setErrorMsg('');
      await saveMember(formData);
    } catch (err: any) {
      setErrorMsg(err.message || 'Gagal menyimpan data.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const potentialParents = members.filter(
    (m) => !formData.id || m.id !== formData.id
  );
  const potentialSpouses = members.filter(
    (m) => !formData.id || m.id !== formData.id
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-heritage-border shadow-warmLg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-md border-b border-heritage-border">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-heritage-olive" />
            <h3 className="font-serif text-lg font-bold text-heritage-charcoal">
              {formData.id ? 'Edit Data Anggota Keluarga' : 'Tambah Anggota Keluarga Baru'}
            </h3>
          </div>
          <button
            onClick={closeModals}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
          {errorMsg && (
            <div className="p-3 bg-rose-50 border border-rose-300 text-rose-800 text-xs rounded-xl">
              {errorMsg}
            </div>
          )}

          {/* Section 1: Identitas Pokok */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-heritage-terracotta flex items-center gap-1.5 border-b border-stone-200 pb-1">
              <User className="w-3.5 h-3.5" />
              <span>Identitas Pokok</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nama Lengkap (dengan Gelar) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Raden Mas Soedirman, S.H."
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nama Panggilan / Sapaan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Mas Dimas / Mbah Putri"
                  value={formData.nickname}
                  onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Jenis Kelamin
                </label>
                <div className="flex gap-4 pt-1">
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-stone-700">
                    <input
                      type="radio"
                      name="gender"
                      value="M"
                      checked={formData.gender === 'M'}
                      onChange={() => setFormData({ ...formData, gender: 'M' })}
                      className="text-heritage-olive focus:ring-heritage-olive"
                    />
                    <span>Laki-laki</span>
                  </label>
                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-stone-700">
                    <input
                      type="radio"
                      name="gender"
                      value="F"
                      checked={formData.gender === 'F'}
                      onChange={() => setFormData({ ...formData, gender: 'F' })}
                      className="text-heritage-olive focus:ring-heritage-olive"
                    />
                    <span>Perempuan</span>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Tingkat Generasi
                </label>
                <select
                  value={formData.generation_level}
                  onChange={(e) =>
                    setFormData({ ...formData, generation_level: parseInt(e.target.value, 10) })
                  }
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                >
                  <option value={1}>Generasi 1 (Sesepuh / Simbah)</option>
                  <option value={2}>Generasi 2 (Anak & Menantu)</option>
                  <option value={3}>Generasi 3 (Cucu)</option>
                  <option value={4}>Generasi 4 (Cicit)</option>
                  <option value={5}>Generasi 5 (Canggah)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 2: Kelahiran, Status & Foto */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-heritage-terracotta flex items-center gap-1.5 border-b border-stone-200 pb-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>Kelahiran & Status</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Tempat Lahir
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Yogyakarta"
                  value={formData.birth_place}
                  onChange={(e) => setFormData({ ...formData, birth_place: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Tanggal Lahir (YYYY-MM-DD)
                </label>
                <input
                  type="text"
                  placeholder="YYYY-MM-DD / YYYY"
                  value={formData.birth_date}
                  onChange={(e) => setFormData({ ...formData, birth_date: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Status Keberadaan
                </label>
                <select
                  value={formData.is_alive ? 'alive' : 'deceased'}
                  onChange={(e) =>
                    setFormData({ ...formData, is_alive: e.target.value === 'alive' })
                  }
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                >
                  <option value="alive">Masih Hidup</option>
                  <option value="deceased">Almarhum / Wafat</option>
                </select>
              </div>

              {!formData.is_alive && (
                <div className="sm:col-span-3">
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    Tanggal Wafat (YYYY-MM-DD atau Tahun)
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: 2018-04-05"
                    value={formData.death_date}
                    onChange={(e) => setFormData({ ...formData, death_date: e.target.value })}
                    className="w-full px-3 py-2 text-sm rounded-xl border border-stone-300 bg-stone-50 text-stone-900"
                  />
                </div>
              )}
            </div>

            {/* Foto Profile, Upload & Preset Quick Pick */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-stone-700">
                  Foto Profil Avatar
                </label>
                {formData.photo_url && (
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, photo_url: '' })}
                    className="text-[10px] text-rose-600 hover:underline"
                  >
                    Hapus Foto
                  </button>
                )}
              </div>

              {/* Upload & Preview Row */}
              <div className="flex items-start gap-3 mb-2.5">
                <div className="w-14 h-14 rounded-2xl overflow-hidden bg-stone-100 border border-stone-300 flex-shrink-0 flex items-center justify-center shadow-2xs">
                  {formData.photo_url ? (
                    <img
                      src={formData.photo_url}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100';
                      }}
                    />
                  ) : (
                    <User className="w-6 h-6 text-stone-400" />
                  )}
                </div>

                <div className="flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <label className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                      isUploadingPhoto
                        ? 'bg-stone-200 text-stone-500 cursor-not-allowed'
                        : 'bg-heritage-olive/10 hover:bg-heritage-olive/20 text-heritage-olive border border-heritage-olive/30'
                    }`}>
                      {isUploadingPhoto ? (
                        <>
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Mengunggah ke Supabase...</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-3.5 h-3.5" />
                          <span>Upload File dari Perangkat</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp,image/jpg"
                        onChange={handlePhotoUpload}
                        disabled={isUploadingPhoto}
                        className="hidden"
                      />
                    </label>
                    <span className="text-[10px] text-stone-400">JPG, PNG, WebP (Maks. 5MB)</span>
                  </div>

                  {photoUploadError && (
                    <p className="text-[11px] text-rose-600">{photoUploadError}</p>
                  )}

                  <input
                    type="text"
                    placeholder="Atau tempel URL gambar (https://...)"
                    value={formData.photo_url}
                    onChange={(e) => setFormData({ ...formData, photo_url: e.target.value })}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-heritage-border focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                  />
                </div>
              </div>

              {/* Preset Avatars */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-[11px] text-stone-600">
                <span className="text-[10px] font-semibold text-stone-400 flex-shrink-0">
                  Pilihan Cepat:
                </span>
                {PRESET_AVATARS.map((p, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setFormData({ ...formData, photo_url: p.url, gender: p.gender as Gender })}
                    className="flex items-center gap-1 px-2 py-1 bg-stone-100 hover:bg-stone-200 rounded-lg flex-shrink-0 transition-colors"
                  >
                    <img src={p.url} alt={p.label} className="w-4 h-4 rounded-full object-cover" />
                    <span>{p.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>


          {/* Section 3: Hubungan Silsilah */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-heritage-terracotta flex items-center gap-1.5 border-b border-stone-200 pb-1">
              <Users className="w-3.5 h-3.5" />
              <span>Tautkan Hubungan Keluarga</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Ayah / Orang Tua 1
                </label>
                <select
                  value={formData.parent1_id}
                  onChange={(e) => setFormData({ ...formData, parent1_id: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                >
                  <option value="">-- Tidak Dipilih / Belum Ada --</option>
                  {potentialParents.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.full_name} ({m.nickname || `Gen ${m.generation_level}`})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Ibu / Orang Tua 2
                </label>
                <select
                  value={formData.parent2_id}
                  onChange={(e) => setFormData({ ...formData, parent2_id: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                >
                  <option value="">-- Tidak Dipilih / Belum Ada --</option>
                  {potentialParents.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.full_name} ({m.nickname || `Gen ${m.generation_level}`})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Pasangan (Suami / Istri)
                </label>
                <select
                  value={formData.spouse_id}
                  onChange={(e) => setFormData({ ...formData, spouse_id: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border focus:border-heritage-olive bg-[#FAF7F2]/50 text-stone-900"
                >
                  <option value="">-- Belum Ada Pasangan --</option>
                  {potentialSpouses.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.full_name} ({m.nickname || `Gen ${m.generation_level}`})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Tahun Pernikahan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 1987"
                  value={formData.marriage_date}
                  onChange={(e) => setFormData({ ...formData, marriage_date: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Domisili, Profesi & Bio */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-heritage-terracotta flex items-center gap-1.5 border-b border-stone-200 pb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>Domisili, Profesi & Catatan</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Kota Domisili Saat Ini
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Jakarta Selatan, Surabaya, Yogyakarta"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Nomor HP / WhatsApp
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 08123456789"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Profesi / Pekerjaan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: Dokter, Insinyur, Dosen, Wiraswasta"
                  value={formData.occupation}
                  onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Riwayat Pendidikan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: S1 Teknik Sipil, S2 Manajemen"
                  value={formData.education}
                  onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Riwayat Hidup & Biografi Singkat
                </label>
                <textarea
                  rows={3}
                  placeholder="Ceritakan peran, kenangan, atau pencapaian beliau dalam keluarga..."
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  className="w-full px-3 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900"
                />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-heritage-border">
            <button
              type="button"
              onClick={closeModals}
              className="px-4 py-2 text-sm font-semibold rounded-xl text-stone-600 hover:bg-stone-100 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-6 py-2 text-sm font-semibold rounded-xl bg-heritage-olive hover:bg-heritage-oliveDark text-white shadow-warm transition-all"
            >
              <Save className="w-4 h-4" />
              <span>{isSubmitting ? 'Menyimpan...' : 'Simpan Data'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
