// Profile photos live in a private Vercel Blob store. The database keeps the
// blob pathname (profile/<userId>/...), and the app shows it through
// /api/profile/photo, which only serves a photo to the account it belongs to.
// Older rows may still hold a URL from the removed Supabase store; those are
// treated as "no photo".

export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
// Photos are shrunk in the browser before upload, so real ones are a few KB
export const PHOTO_MAX_BYTES = 1024 * 1024;

export const photoPrefix = (userId: string) => `profile/${userId}/`;

export const isOwnPhoto = (userId: string, pathname: string) =>
  pathname.startsWith(photoPrefix(userId)) && !pathname.includes("..");

/** Image src for a stored photo, or null when there is none to show. */
export const photoSrc = (stored?: string | null) =>
  stored?.startsWith("profile/") ? `/api/profile/photo?p=${encodeURIComponent(stored)}` : null;
