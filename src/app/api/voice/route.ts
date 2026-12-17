import { auth } from '@/auth';
import { VOICE_MAX_CHARS, isVoiceStyle } from '@/lib/voiceConfig';
import { recordVoice, savedVoice } from '@/lib/voiceStore';

// A spoken line as mp3. Signed-in users only, so strangers can't run up the OpenAI bill.
// The URL carries the voice version, so the browser may keep the file forever.
const headers = { 'Content-Type': 'audio/mpeg', 'Cache-Control': 'private, max-age=31536000, immutable' };

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) return new Response(null, { status: 401 });

  const params = new URL(req.url).searchParams;
  const text = (params.get('t') ?? '').trim();
  const style = params.get('s');
  if (!text || text.length > VOICE_MAX_CHARS || !isVoiceStyle(style)) return new Response(null, { status: 400 });

  const saved = await savedVoice(text, style);
  if (saved) return new Response(saved, { headers });

  if (!process.env.OPENAI_API_KEY) return new Response(null, { status: 503 });
  try {
    const audio = await recordVoice(text, style);
    return new Response(new Uint8Array(audio), { headers });
  } catch (error) {
    console.error('Recording a voice line failed:', error);
    // The browser falls back to its own voice
    return new Response(null, { status: 502 });
  }
}
