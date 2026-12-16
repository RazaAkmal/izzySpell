"use client";

import { useEffect, useId, useRef } from "react";
import type { Mood } from "./mascot";

type Eye = { cx: number; cy: number; rx: number; ry: number; iris: number };

/** Where the eyes sit in a character's artwork, in image pixels, and their colours. */
export type EyeSpec = {
  eyes: Eye[];
  sclera: [string, string];
  irisColor: string;
  pupilColor: string;
  outline: string;
  /** Skin colour for the eyelids, top to bottom */
  skin: [string, string];
};

// Moods that look straight ahead instead of following the pointer
const FIXED_GAZE: Partial<Record<Mood, [number, number]>> = {
  thinking: [0.7, -0.8],
  oops: [0, 0],
  cheer: [0, 0],
  password: [0, 0],
};

/**
 * Live eyes drawn over the artwork's own: pupils follow the pointer (or the
 * focused field), blink now and then, and react to the mascot's mood.
 * Updates write transforms straight to the DOM once per frame, so moving the
 * mouse never re-renders React.
 */
export function MascotEyes({ spec, mood, width, height }: { spec: EyeSpec; mood: Mood; width: number; height: number }) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const irisRefs = useRef<(SVGGElement | null)[]>([]);
  const moodRef = useRef(mood);
  const schedule = useRef<() => void>(() => {});

  useEffect(() => {
    moodRef.current = mood;
    schedule.current();
  }, [mood]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let target: { x: number; y: number } | null = null;
    let field: { x: number; y: number } | null = null;
    // A small resting glance used before the pointer moves and when it sits still
    let wander: [number, number] = [0.3, 0.2];
    let lastMove = 0;
    let frame = 0;
    let timer: ReturnType<typeof setTimeout>;

    const update = () => {
      frame = 0;
      const box = svg.getBoundingClientRect();
      if (!box.width) return; // hidden copy for the other breakpoint
      const s = Math.min(box.width / width, box.height / height);
      const left = box.left + (box.width - width * s) / 2;
      const top = box.top + (box.height - height * s) / 2;
      const fixed = FIXED_GAZE[moodRef.current];

      spec.eyes.forEach((eye, i) => {
        const el = irisRefs.current[i];
        if (!el) return;
        let ux = wander[0];
        let uy = wander[1];
        // While typing, watch the field rather than wherever the mouse was left
        const look = moodRef.current === "typing" && field ? field : target;
        if (fixed) [ux, uy] = fixed;
        else if (look) {
          const dx = look.x - (left + eye.cx * s);
          const dy = look.y - (top + eye.cy * s);
          const d = Math.hypot(dx, dy) || 1;
          // Full deflection once the target is a little way off; gentler up close
          const k = Math.min(1, d / 160) / d;
          ux = dx * k;
          uy = dy * k;
        }
        const ox = ux * (eye.rx - eye.iris - 1);
        const oy = uy * (eye.ry - eye.iris - 1);
        el.style.transform = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
      });
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    schedule.current = request;

    const onMove = (e: PointerEvent) => {
      target = { x: e.clientX, y: e.clientY };
      lastMove = performance.now();
      request();
    };
    // Look at whichever field is being filled in, which also covers phones
    const onFocus = (e: FocusEvent) => {
      if (!(e.target instanceof HTMLElement) || e.target === document.body) return;
      const r = e.target.getBoundingClientRect();
      field = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
      lastMove = performance.now();
      request();
    };

    const blink = () => {
      const m = moodRef.current;
      if (m !== "password" && m !== "cheer") {
        svg.dataset.blink = "";
        setTimeout(() => delete svg.dataset.blink, 140);
        // Sometimes a quick double blink
        if (Math.random() < 0.2) setTimeout(() => {
          svg.dataset.blink = "";
          setTimeout(() => delete svg.dataset.blink, 120);
        }, 280);
      }
      // Idle for a while: glance somewhere new
      if (performance.now() - lastMove > 3000 && Math.random() < 0.5) {
        target = null;
        wander = [Math.random() * 1.6 - 0.8, Math.random() * 1.2 - 0.5];
        request();
      }
      timer = setTimeout(blink, 2200 + Math.random() * 3800);
    };

    request();
    if (still) return () => cancelAnimationFrame(frame);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("focusin", onFocus);
    timer = setTimeout(blink, 1500 + Math.random() * 2000);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("focusin", onFocus);
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  }, [spec, width, height]);

  const closed = mood === "password" || mood === "cheer";

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      className="lp-eyes pointer-events-none absolute inset-0 h-full w-full"
      data-mood={mood}
      data-closed={closed ? "" : undefined}
      aria-hidden="true"
    >
      <defs>
        {/* Lit from the top left and shaded toward the rim, like the painted 3D eyes */}
        <radialGradient id={`${uid}-sclera`} cx="0.38" cy="0.32" r="0.75">
          <stop offset="0" stopColor={spec.sclera[0]} />
          <stop offset="0.55" stopColor={spec.sclera[0]} />
          <stop offset="1" stopColor={spec.sclera[1]} />
        </radialGradient>
        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={spec.skin[0]} />
          <stop offset="1" stopColor={spec.skin[1]} />
        </linearGradient>
      </defs>

      {spec.eyes.map((eye, i) => {
        const clip = `${uid}-clip-${i}`;
        return (
          <g key={i}>
            <clipPath id={clip}>
              <ellipse cx={eye.cx} cy={eye.cy} rx={eye.rx + 3} ry={eye.ry + 3} />
            </clipPath>
            {/* Covers the painted eye so the live one replaces it */}
            <ellipse cx={eye.cx} cy={eye.cy} rx={eye.rx + 1} ry={eye.ry + 1} fill={`url(#${uid}-sclera)`} stroke={spec.outline} strokeWidth={eye.rx * 0.06} />
            <g clipPath={`url(#${clip})`}>
              <g ref={(el) => { irisRefs.current[i] = el; }} className="lp-iris">
                <circle cx={eye.cx} cy={eye.cy} r={eye.iris} fill={spec.irisColor} stroke="rgba(0,0,0,0.18)" strokeWidth={eye.iris * 0.09} />
                <circle className="lp-pupil" cx={eye.cx} cy={eye.cy} r={eye.iris * 0.66} fill={spec.pupilColor} />
                <circle cx={eye.cx - eye.iris * 0.35} cy={eye.cy - eye.iris * 0.4} r={eye.iris * 0.22} fill="#fff" />
                <circle cx={eye.cx + eye.iris * 0.3} cy={eye.cy + eye.iris * 0.3} r={eye.iris * 0.1} fill="#fff" opacity={0.8} />
              </g>
              <rect
                className="lp-lid"
                x={eye.cx - eye.rx - 3}
                y={eye.cy - eye.ry - 3}
                width={eye.rx * 2 + 6}
                height={eye.ry * 2 + 6}
                fill={`url(#${uid}-skin)`}
              />
            </g>
            {/* Lash line on closed eyes: a happy arch when cheering, a soft curve otherwise */}
            <path
              className="lp-lash"
              d={
                mood === "cheer"
                  ? `M${eye.cx - eye.rx * 0.7} ${eye.cy + eye.ry * 0.2} Q${eye.cx} ${eye.cy - eye.ry * 0.6} ${eye.cx + eye.rx * 0.7} ${eye.cy + eye.ry * 0.2}`
                  : `M${eye.cx - eye.rx * 0.75} ${eye.cy + eye.ry * 0.1} Q${eye.cx} ${eye.cy + eye.ry * 0.55} ${eye.cx + eye.rx * 0.75} ${eye.cy + eye.ry * 0.1}`
              }
              fill="none"
              stroke={spec.pupilColor}
              strokeWidth={eye.rx * 0.16}
              strokeLinecap="round"
            />
          </g>
        );
      })}
    </svg>
  );
}
