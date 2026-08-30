'use client';

import React, { useState } from 'react';
import { useFamily } from '@/context/FamilyContext';
import {
  X,
  Settings,
  Download,
  Upload,
  RotateCcw,
  Shield,
  Eye,
  EyeOff,
  Check,
  AlertTriangle,
  Save,
  Cloud,
  CloudOff,
  RefreshCw,
  Database,
  Loader2,
} from 'lucide-react';

export function SettingsModal() {
  const {
    isSettingsOpen,
    closeSettings,
    config,
    updateConfig,
    exportDataJson,
    importDataJson,
    resetToDefaultData,
    isAdmin,
    isCloudConnected,
    isCloudSyncing,
    cloudStatusMessage,
    syncCloudData,
    pushLocalDataToCloud,
  } = useFamily();

  const [formData, setFormData] = useState({
    familyTitle: config.familyTitle,
    familySubtitle: config.familySubtitle,
    originCity: config.originCity,
    contactPrivacy: config.contactPrivacy,
    adminPin: config.adminPin,
  });

  const [importStatus, setImportStatus] = useState<string>('');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [cloudActionMsg, setCloudActionMsg] = useState<string>('');
  const [isProcessingCloud, setIsProcessingCloud] = useState(false);

  if (!isSettingsOpen) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateConfig(formData);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleExport = () => {
    const jsonStr = exportDataJson();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `silsilah-keluarga-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleFileImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const content = event.target?.result as string;
      const ok = await importDataJson(content);
      if (ok) {
        setImportStatus('Data berhasil diimpor & dipulihkan ke aplikasi!');
      } else {
        setImportStatus('Gagal membaca file JSON. Format tidak sesuai.');
      }
    };
    reader.readAsText(file);
  };

  const handleReset = async () => {
    if (
      window.confirm(
        'Apakah Anda yakin ingin mengembalikan seluruh data silsilah ke contoh awal (default)? Data kustom akan terhapus.'
      )
    ) {
      await resetToDefaultData();
      closeSettings();
    }
  };

  const handlePushToCloud = async () => {
    setIsProcessingCloud(true);
    const res = await pushLocalDataToCloud();
    setCloudActionMsg(res.message);
    setIsProcessingCloud(false);
    setTimeout(() => setCloudActionMsg(''), 4000);
  };

  const handlePullFromCloud = async () => {
    setIsProcessingCloud(true);
    const ok = await syncCloudData();
    setCloudActionMsg(ok ? 'Berhasil memuat data terbaru dari Supabase!' : 'Gagal memuat data dari Supabase.');
    setIsProcessingCloud(false);
    setTimeout(() => setCloudActionMsg(''), 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-heritage-border shadow-warmLg"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-white/95 backdrop-blur-md border-b border-heritage-border">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-heritage-olive" />
            <h3 className="font-serif text-lg font-bold text-heritage-charcoal">
              Pengaturan & Arsip Data Trah
            </h3>
          </div>
          <button
            onClick={closeSettings}
            className="p-1.5 text-stone-400 hover:text-stone-700 hover:bg-stone-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* Cloud Database Status Card */}
          <div className={`p-4 rounded-2xl border ${
            isCloudConnected 
              ? 'bg-emerald-50/70 border-emerald-200' 
              : 'bg-amber-50/70 border-amber-200'
          }`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${
                  isCloudConnected ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {isCloudConnected ? <Cloud className="w-4 h-4" /> : <CloudOff className="w-4 h-4" />}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                    <span>Database Cloud Supabase:</span>
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      isCloudConnected ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
                    }`}>
                      {isCloudConnected ? 'Terhubung (Online)' : 'Lokal / Offline'}
                    </span>
                  </h4>
                  <p className="text-[11px] text-stone-600 mt-0.5">
                    {cloudStatusMessage}
                  </p>
                </div>
              </div>

              {isCloudConnected && (
                <button
                  type="button"
                  onClick={handlePullFromCloud}
                  disabled={isCloudSyncing || isProcessingCloud}
                  className="p-1.5 text-stone-600 hover:text-stone-900 hover:bg-white rounded-lg border border-stone-300 transition-colors"
                  title="Tarik Data Terbaru dari Supabase"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isCloudSyncing || isProcessingCloud ? 'animate-spin' : ''}`} />
                </button>
              )}
            </div>

            {cloudActionMsg && (
              <p className="text-[11px] font-medium text-emerald-800 bg-emerald-100/80 px-2.5 py-1 rounded-lg mt-2.5">
                {cloudActionMsg}
              </p>
            )}

            {isCloudConnected && isAdmin && (
              <div className="mt-3 pt-2.5 border-t border-emerald-200/60 flex items-center justify-between">
                <span className="text-[10px] text-stone-600">Simpan paksa seluruh data lokal ke cloud:</span>
                <button
                  type="button"
                  onClick={handlePushToCloud}
                  disabled={isProcessingCloud}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold bg-emerald-700 hover:bg-emerald-800 text-white rounded-lg transition-colors"
                >
                  {isProcessingCloud ? <Loader2 className="w-3 h-3 animate-spin" /> : <Database className="w-3 h-3" />}
                  <span>Push Data Lokal ke Supabase</span>
                </button>
              </div>
            )}
          </div>

          {saveSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs rounded-xl flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>Pengaturan berhasil disimpan dan disinkronkan!</span>
            </div>
          )}

          {/* Form Config */}
          <form onSubmit={handleSave} className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-heritage-terracotta border-b border-stone-200 pb-1">
              Identitas & Penamaan Trah
            </h4>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Judul Keluarga / Nama Trah
              </label>
              <input
                type="text"
                value={formData.familyTitle}
                onChange={(e) => setFormData({ ...formData, familyTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900 focus:border-heritage-olive focus:ring-1 focus:ring-heritage-olive"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 mb-1">
                Semboyan / Subtitle Keluarga
              </label>
              <input
                type="text"
                value={formData.familySubtitle}
                onChange={(e) => setFormData({ ...formData, familySubtitle: e.target.value })}
                className="w-full px-3.5 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900 focus:border-heritage-olive"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Daerah / Kota Asal Trah
                </label>
                <input
                  type="text"
                  value={formData.originCity}
                  onChange={(e) => setFormData({ ...formData, originCity: e.target.value })}
                  className="w-full px-3.5 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900 focus:border-heritage-olive"
                />
              </div>

              {isAdmin && (
                <div>
                  <label className="block text-xs font-semibold text-stone-700 mb-1">
                    PIN Pengurus (Ganti PIN)
                  </label>
                  <input
                    type="password"
                    value={formData.adminPin}
                    onChange={(e) => setFormData({ ...formData, adminPin: e.target.value })}
                    className="w-full px-3.5 py-2 text-sm rounded-xl border border-heritage-border bg-[#FAF7F2]/50 text-stone-900 focus:border-heritage-olive font-mono"
                  />
                </div>
              )}
            </div>

            {/* Privacy Switch */}
            <div className="pt-2">
              <label className="flex items-center justify-between p-3.5 rounded-xl border border-heritage-border bg-stone-50/50 cursor-pointer hover:bg-stone-50 transition-colors">
                <div className="space-y-0.5">
                  <div className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                    {formData.contactPrivacy ? (
                      <EyeOff className="w-3.5 h-3.5 text-rose-600" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 text-emerald-600" />
                    )}
                    <span>Sembunyikan Nomor Telepon / Kontak untuk Publik</span>
                  </div>
                  <p className="text-[11px] text-stone-500">
                    Jika aktif, nomor telepon & tombol WhatsApp hanya terlihat setelah pengurus login.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={formData.contactPrivacy}
                  onChange={(e) =>
                    setFormData({ ...formData, contactPrivacy: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-heritage-olive focus:ring-heritage-olive"
                />
              </label>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded-xl bg-heritage-olive hover:bg-heritage-oliveDark text-white shadow-warm transition-all"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Simpan Perubahan</span>
              </button>
            </div>
          </form>

          {/* Backup & Restore Section */}
          <div className="pt-4 border-t border-heritage-border space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-heritage-terracotta border-b border-stone-200 pb-1">
              Cadangan & Pemulihan Data (JSON)
            </h4>

            {importStatus && (
              <div className="p-3 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-xl">
                {importStatus}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleExport}
                className="flex items-center justify-center gap-2 p-3 bg-stone-50 hover:bg-stone-100 border border-stone-300 rounded-xl text-xs font-semibold text-stone-800 transition-colors"
              >
                <Download className="w-4 h-4 text-heritage-olive" />
                <span>Unduh File Cadangan (JSON)</span>
              </button>

              <label className="flex items-center justify-center gap-2 p-3 bg-stone-50 hover:bg-stone-100 border border-stone-300 rounded-xl text-xs font-semibold text-stone-800 cursor-pointer transition-colors">
                <Upload className="w-4 h-4 text-heritage-terracotta" />
                <span>Pulihkan Data dari JSON</span>
                <input
                  type="file"
                  accept=".json"
                  onChange={handleFileImport}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Reset to Default */}
          <div className="pt-4 border-t border-heritage-border flex items-center justify-between">
            <div className="text-xs text-stone-500">
              Ingin mengulang dengan data placeholder awal?
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Data ke Default</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

