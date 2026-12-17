"use client";

import { VOICE_MAX_CHARS, voiceUrl, type VoiceStyle } from "./voiceConfig";

// Plays a line in the app's recorded voice (see voiceConfig.ts). If the recording can't load
// in time (no connection, signed out, server trouble) the device's own voice reads it instead,
// so a child always hears the line. Only one line plays at a time.

// Recordings already downloaded, as in-memory files (url → object URL), oldest first, so a
// line that was loaded ahead plays the moment it's needed
const ready = new Map<string, string>();
const KEEP = 200;
// Lines waiting to be downloaded, a few at a time so the page itself stays quick
const queue: string[] = [];
const queued = new Set<string>();
const AT_ONCE = 3;
let active = 0;
// How long a recording may take to start before the device voice takes over
const WAIT_MS = 3000;

let stopCurrent: (() => void) | null = null;

function keep(url: string, objectUrl: string) {
  ready.set(url, objectUrl);
  if (ready.size > KEEP) {
    const [oldest, file] = ready.entries().next().value!;
    ready.delete(oldest);
    URL.revokeObjectURL(file);
  }
}

function download() {
  while (active < AT_ONCE && queue.length) {
    const url = queue.shift()!;
    active++;
    fetch(url)
      .then((r) => (r.ok ? r.blob() : null))
      .then((file) => { if (file?.size) keep(url, URL.createObjectURL(file)); })
      .catch(() => {})
      .finally(() => { queued.delete(url); active--; download(); });
  }
}

/** Starts downloading lines that are about to be said: the next lesson step, a list's words. */
export function preloadVoice(texts: (string | undefined)[], style: VoiceStyle = "line") {
  if (typeof window === "undefined") return;
  for (const t of texts) {
    if (!t || !t.trim() || t.trim().length > VOICE_MAX_CHARS) continue;
    const url = voiceUrl(t, style);
    if (ready.has(url) || queued.has(url)) continue;
    queued.add(url);
    queue.push(url);
  }
  download();
}

export function stopVoice() {
  stopCurrent?.();
  stopCurrent = null;
  if (typeof window !== "undefined") window.speechSynthesis?.cancel();
}

// Natural-sounding device voices first, then ones that ship with common devices
const PREFERRED = ["Microsoft Ava", "Microsoft Jenny", "Microsoft Aria", "Microsoft Ana", "Google US English", "Samantha", "Karen", "Moira", "Tessa"];

function deviceVoice(): SpeechSynthesisVoice | undefined {
  const voices = (window.speechSynthesis?.getVoices() ?? []).filter((v) => v.lang.startsWith("en"));
  const natural = voices.find((v) => /natural|enhanced|premium/i.test(v.name) && v.lang === "en-US");
  if (natural) return natural;
  for (const name of PREFERRED) {
    const v = voices.find((voice) => voice.name.startsWith(name));
    if (v) return v;
  }
  return voices.find((v) => v.lang === "en-US") ?? voices[0];
}

export type PlayOptions = { style?: VoiceStyle; rate?: number; pitch?: number };
// "blocked": the browser allows no sound until the child has touched the page
export type PlayResult = "done" | "stopped" | "blocked" | "failed";

/** Says `text` and resolves when it has finished, was stopped, or couldn't play. */
export function playVoice(text: string, { style = "line", rate = 0.92, pitch = 1.08 }: PlayOptions = {}): Promise<PlayResult> {
  if (typeof window === "undefined" || !text.trim()) return Promise.resolve("failed");
  stopVoice();
  return new Promise<PlayResult>((resolve) => {
    let finished = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let audio: HTMLAudioElement | null = null;
    const finish = (result: PlayResult) => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      if (audio) { audio.onended = audio.onerror = audio.onplaying = null; }
      if (stopCurrent === stop) stopCurrent = null;
      resolve(result);
    };
    const stop = () => { audio?.pause(); finish("stopped"); };
    stopCurrent = stop;

    const sayWithDeviceVoice = () => {
      if (finished) return;
      audio?.pause();
      if (audio) { audio.onended = audio.onerror = audio.onplaying = null; }
      const synth = window.speechSynthesis;
      if (!synth) return finish("failed");
      const u = new SpeechSynthesisUtterance(text);
      const voice = deviceVoice();
      if (voice) u.voice = voice;
      u.lang = voice?.lang ?? "en-US";
      u.rate = rate;
      u.pitch = pitch;
      u.onend = () => finish("done");
      u.onerror = (e) => finish(e.error === "not-allowed" ? "blocked" : e.error === "canceled" || e.error === "interrupted" ? "stopped" : "failed");
      synth.speak(u);
      // Some browsers never report the end; don't leave anyone waiting
      timers.push(setTimeout(() => finish("done"), 1500 + text.length * 110));
    };

    if (text.trim().length > VOICE_MAX_CHARS) return sayWithDeviceVoice();
    // Played straight away (not after a download) because iPads only allow sound that starts
    // inside the tap; a line that isn't downloaded yet streams from the server
    const url = voiceUrl(text, style);
    audio = new Audio(ready.get(url) ?? url);
    const startTimer = setTimeout(sayWithDeviceVoice, WAIT_MS);
    timers.push(startTimer);
    audio.onplaying = () => clearTimeout(startTimer);
    audio.onended = () => finish("done");
    audio.onerror = sayWithDeviceVoice;
    audio.play().catch((e: unknown) => {
      // Sound is blocked until the child touches the page: the device voice would be too
      if (e instanceof DOMException && e.name === "NotAllowedError") finish("blocked");
      else if (!(e instanceof DOMException && e.name === "AbortError")) sayWithDeviceVoice();
    });
  });
}
