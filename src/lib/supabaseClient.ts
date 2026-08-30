import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('http') &&
    !supabaseUrl.includes('xxxxxxxxxxxxxxxxxxxx') &&
    !supabaseUrl.includes('your-project-ref')
  );
};

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;

/**
 * Upload gambar profil ke bucket Supabase Storage "family-avatars"
 * Mengembalikan URL publik gambar jika berhasil, atau null jika gagal.
 */
export async function uploadAvatarImage(file: File): Promise<{ url: string | null; error?: string }> {
  if (!isSupabaseConfigured() || !supabase) {
    return { url: null, error: 'Supabase belum terkonfigurasi. Silakan isi URL & Anon Key di file .env' };
  }

  try {
    const fileExt = file.name.split('.').pop() || 'jpg';
    const fileName = `avatar-${Date.now()}-${Math.random().toString(36).substring(2, 7)}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('family-avatars')
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) {
      console.error('Supabase storage upload error:', uploadError);
      return { url: null, error: uploadError.message };
    }

    const { data } = supabase.storage
      .from('family-avatars')
      .getPublicUrl(filePath);

    return { url: data.publicUrl };
  } catch (err: any) {
    console.error('Upload avatar exception:', err);
    return { url: null, error: err.message || 'Gagal mengunggah foto' };
  }
}

/**
 * Memeriksa status kesehatan koneksi database Supabase
 */
export async function checkSupabaseHealth(): Promise<{ connected: boolean; message: string }> {
  if (!isSupabaseConfigured() || !supabase) {
    return { connected: false, message: 'Kredensial Supabase belum disetel di environment variables.' };
  }

  try {
    const { error } = await supabase.from('family_config').select('id').limit(1);
    if (error) {
      return { connected: false, message: `Error Supabase: ${error.message}` };
    }
    return { connected: true, message: 'Terhubung ke database Supabase dengan sukses.' };
  } catch (err: any) {
    return { connected: false, message: err.message || 'Gagal tersambung ke Supabase.' };
  }
}

