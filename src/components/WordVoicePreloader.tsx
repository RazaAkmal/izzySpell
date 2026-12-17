"use client";

import { useEffect } from "react";
import { preloadVoice } from "@/lib/voicePlayer";

/** Downloads a list's spoken words in the background, so "hear the word" plays at once. */
export function WordVoicePreloader({ words }: { words: string[] }) {
  useEffect(() => preloadVoice(words, "word"), [words]);
  return null;
}
