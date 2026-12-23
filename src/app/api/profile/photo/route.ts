import { get, put } from '@vercel/blob';
import { auth } from '@/auth';
import { PHOTO_MAX_BYTES, PHOTO_TYPES, isOwnPhoto, photoPrefix } from '@/lib/profilePhoto';

const json = (body: object, status: number) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });

// Upload: the browser sends the already shrunk image as the raw request body.
// Saving it to the profile happens separately, when the form is submitted.
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return json({ error: 'Not authenticated' }, 401);

  const type = req.headers.get('content-type') ?? '';
  if (!PHOTO_TYPES.includes(type)) return json({ error: 'Please choose a .png or .jpeg image.' }, 400);

  const body = await req.arrayBuffer();
  if (body.byteLength === 0 || body.byteLength > PHOTO_MAX_BYTES) {
    return json({ error: 'Image is too large. Please choose a smaller one.' }, 400);
  }

  try {
    const ext = type.split('/')[1];
    const blob = await put(`${photoPrefix(userId)}photo.${ext}`, body, {
      access: 'private',
      addRandomSuffix: true,
      contentType: type,
    });
    return json({ pathname: blob.pathname }, 200);
  } catch (error) {
    console.error('Profile photo upload failed:', error);
    return json({ error: 'Image upload failed. Please try again.' }, 502);
  }
}

// Download: only the signed-in owner can see a photo
export async function GET(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) return new Response(null, { status: 401 });

  const pathname = new URL(req.url).searchParams.get('p') ?? '';
  if (!isOwnPhoto(userId, pathname)) return new Response(null, { status: 404 });

  try {
    const result = await get(pathname, { access: 'private' });
    if (!result || result.statusCode !== 200) return new Response(null, { status: 404 });
    return new Response(result.stream, {
      headers: {
        'Content-Type': result.blob.contentType,
        // Every upload gets a new random name, so a pathname never changes content
        'Cache-Control': 'private, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Profile photo read failed:', error);
    return new Response(null, { status: 502 });
  }
}
