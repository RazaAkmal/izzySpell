import { createHash } from "node:crypto";
import { get, put } from "@vercel/blob";
import OpenAI from "openai";
import { VOICE_MAX_CHARS, VOICE_MODEL, VOICE_NAME, VOICE_STYLES, VOICE_VERSION, type VoiceStyle } from "./voiceConfig";

// Server only: finds a line's recording in Blob, or records it with OpenAI and saves it, so
// every line is paid for once. Used by /api/voice and scripts/record-voice.mjs.

export const voicePath = (text: string, style: VoiceStyle) =>
  `voice/${VOICE_VERSION}/${style}/${createHash("sha256").update(text.trim()).digest("hex")}.mp3`;

let client: OpenAI | null = null;

/** Records a line with OpenAI (paid) and saves it to Blob. Returns the mp3 bytes. */
export async function recordVoice(text: string, style: VoiceStyle): Promise<Buffer> {
  client ??= new OpenAI();
  const res = await client.audio.speech.create({
    model: VOICE_MODEL,
    voice: VOICE_NAME,
    input: text.trim(),
    instructions: VOICE_STYLES[style],
    response_format: "mp3",
  });
  const audio = Buffer.from(await res.arrayBuffer());
  try {
    await put(voicePath(text, style), audio, { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "audio/mpeg" });
  } catch (error) {
    // Still play it; it gets recorded again next time
    console.error("Saving a voice line failed:", error);
  }
  return audio;
}

/** The saved recording as a stream, or null when the line hasn't been recorded yet. */
export async function savedVoice(text: string, style: VoiceStyle): Promise<ReadableStream<Uint8Array> | null> {
  const path = voicePath(text, style);
  // The CDN copy is fastest, but it can remember a "not found" from before the line was
  // saved, so a miss is checked at the origin before the line is recorded again
  for (const useCache of [true, false]) {
    try {
      const result = await get(path, { access: "private", useCache });
      if (result && result.statusCode === 200) return result.stream;
    } catch {}
  }
  return null;
}

/** Records the lines not saved yet, a few at a time, e.g. a new list's words. Never throws. */
export async function recordMissing(texts: string[], style: VoiceStyle) {
  const todo = [...new Set(texts.map((t) => t.trim()))].filter((t) => t && t.length <= VOICE_MAX_CHARS);
  const queue = [...todo];
  const worker = async () => {
    for (let t = queue.shift(); t !== undefined; t = queue.shift()) {
      try {
        const saved = await savedVoice(t, style);
        if (saved) await saved.cancel();
        else await recordVoice(t, style);
      } catch (error) {
        console.error("Recording a voice line failed:", error);
      }
    }
  };
  if (process.env.OPENAI_API_KEY) await Promise.all([worker(), worker(), worker(), worker()]);
}
