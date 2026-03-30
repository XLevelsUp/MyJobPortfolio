/**
 * Storage utility — stub for file/image upload functionality.
 * Replace this with your actual storage provider (Supabase Storage, S3, etc.)
 */

export async function uploadFile(
  _file: File,
  _path: string
): Promise<{ url: string }> {
  // TODO: implement with Supabase Storage or equivalent
  throw new Error('Storage not configured');
}

export async function deleteFile(_path: string): Promise<void> {
  // TODO: implement with Supabase Storage or equivalent
  throw new Error('Storage not configured');
}
