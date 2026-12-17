"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { playVoice, stopVoice } from "@/lib/voicePlayer";

const isSpeechSupported = () =>
  typeof window !== "undefined" && ("speechSynthesis" in window || "Audio" in window);

// onUnavailable (optional): called when speech cannot play (no support, no voices, error)
function TextToSpeech({
  spell,
  heightWidth,
  onUnavailable,
  label = "Hear the word",
  imgClassName = "",
  autoPlay = false,
}: {
  spell: string;
  heightWidth: number;
  onUnavailable?: () => void;
  // Responsive size classes for the icon (heightWidth is the intrinsic/default size)
  imgClassName?: string;
  // Screen reader name for the button (the word itself is never read out, that'd give it away)
  label?: string;
  // Say the word by itself whenever it changes. Browsers block speech until the user has
  // interacted with the page, so the very first word may still need a tap.
  autoPlay?: boolean;
}) {
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (!autoPlay || !isSpeechSupported()) return;
    // Browsers without the User Activation API (older Safari) just try and fail silently
    const nav = navigator as Navigator & { userActivation?: { hasBeenActive: boolean } };
    if (nav.userActivation && !nav.userActivation.hasBeenActive) return;
    // Short pause so the new word's letters are on screen first
    const timer = setTimeout(() => {
      try {
        // Quiet: auto-play never triggers the "can't speak" fallback (in Quiz that would show
        // the word). Voices often aren't loaded yet here; a tap on the button still reports it.
        startSpeaking(spell, true);
      } catch (error) {
        console.error("Text-to-speech failed:", error);
      }
    }, 400);
    return () => clearTimeout(timer);
    // Only when the word changes (startSpeaking reads the latest props itself)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [spell, autoPlay]);

  const pronounceText = (text: string) => {
    if (!isSpeechSupported()) {
      onUnavailable?.();
      return;
    }

    try {
      speakText(text);
    } catch (error) {
      console.error("Text-to-speech failed:", error);
      setIsSpeaking(false);
      onUnavailable?.();
    }
  };

  const speakText = (text: string) => {
    // Toggle off if already speaking
    if (isSpeaking) {
      stopVoice();
      setIsSpeaking(false);
      return;
    }
    startSpeaking(text);
  };

  // The word plays in the app's recorded voice, or the device's own voice when that can't load
  const startSpeaking = (text: string, quiet = false) => {
    setIsSpeaking(true);
    void playVoice(text, {
      style: "word",
      rate: 0.7,   // Slow enough for grade 1 to catch each sound (device voice)
      pitch: 1.15, // Slightly higher: friendlier, less monotone (device voice)
    }).then((result) => {
      setIsSpeaking(false);
      if (result === "failed" && !quiet) onUnavailable?.();
    });
  };

  // A real button so it can be reached and pressed with the keyboard
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isSpeaking}
      onClick={() => pronounceText(spell)}
      className="inline-flex flex-shrink-0 rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-blue focus-visible:ring-offset-2"
    >
      <Image
        alt=""
        width={heightWidth}
        height={heightWidth}
        src="/images/SpeakerIcon.svg"
        className={`cursor-pointer transition-opacity ${imgClassName} ${isSpeaking ? "opacity-50" : "opacity-100"}`}
      />
    </button>
  );
}

export default TextToSpeech;
