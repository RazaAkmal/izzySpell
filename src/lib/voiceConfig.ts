// The app's spoken voice: OpenAI text-to-speech, made once per line and kept in Vercel Blob.
// Shared by the browser player and the /api/voice route, so both agree on which voice a line
// was recorded with. Changing the voice, model or a style's instructions gives every line a
// new storage key, so lines are recorded again with the new voice.

export const VOICE_MODEL = "gpt-4o-mini-tts";
// One of OpenAI's voices: alloy, ash, ballad, coral, echo, fable, nova, onyx, sage, shimmer, verse
export const VOICE_NAME = "coral";

// "line": the buddy talking (lessons, questions, praise). "word": a spelling word on its own.
export type VoiceStyle = "line" | "word";

export const VOICE_STYLES: Record<VoiceStyle, string> = {
  line:
    "You are a warm, patient primary school teacher talking to a 6 year old. Speak slowly and clearly, " +
    "with a friendly, encouraging smile in your voice. Read maths naturally: '9 + 5' is 'nine plus five', " +
    "'15¢' is 'fifteen cents', '3:30' is 'three thirty'. Keep it calm, not over-excited.",
  word:
    "You are a primary school teacher giving a spelling word to a 6 year old. Say only the word, slowly " +
    "and very clearly, with the natural standard pronunciation. Calm and friendly.",
};

// Longest line the route will record; longer text uses the browser's own voice
export const VOICE_MAX_CHARS = 300;

// Short id of the current voice settings: part of every line's storage key and URL, so a
// change of voice never plays an old recording (from Blob or the browser's cache)
const hash = (s: string) => [...s].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7).toString(36);
export const VOICE_VERSION = hash([VOICE_MODEL, VOICE_NAME, VOICE_STYLES.line, VOICE_STYLES.word].join("|"));

export const isVoiceStyle = (s: string | null): s is VoiceStyle => s === "line" || s === "word";

/** Where a line is fetched from in the browser. */
export const voiceUrl = (text: string, style: VoiceStyle = "line") =>
  `/api/voice?s=${style}&v=${VOICE_VERSION}&t=${encodeURIComponent(text.trim())}`;
