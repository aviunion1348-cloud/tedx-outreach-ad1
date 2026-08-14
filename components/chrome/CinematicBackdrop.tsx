"use client";

import { useEffect, useRef } from "react";

// Cinematic streaming background for the TEDx app — streams the two space
// videos from CDN (no bundling, keeps workspace tiny) with the rAF crossfade
// loop from the reference spec, plus a scroll-linked "assembly" effect.

const HERO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_080021_d598092b-c4c2-4e53-8e46-94cf9064cd50.mp4";
const CAPS =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4";

const FADE_MS = 500;
const FADE_OUT_LEAD = 0.55;

function FadingVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const rafRef = useRef<number>(0);
  const fadingRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const fadeTo = (target: number, duration: number) => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      const start = performance.now();
      const startO = parseFloat(el.style.opacity || "0") || 0;
      const diff = target - startO;
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        el.style.opacity = String(startO + diff * p);
        if (p < 1) rafRef.current = requestAnimationFrame(step);
      };
      rafRef.current = requestAnimationFrame(step);
    };

    const onLoaded = () => {
      el.style.opacity = "0";
      el.play().catch(() => {});
      fadeTo(1, FADE_MS);
    };
    const onTime = () => {
      if (!fadingRef.current && el.duration - el.currentTime <= FADE_OUT_LEAD && el.duration - el.currentTime > 0) {
        fadingRef.current = true;
        fadeTo(0, FADE_MS);
      }
    };
    const onEnded = () => {
      el.style.opacity = "0";
      setTimeout(() => {
        el.currentTime = 0;
        el.play().catch(() => {});
        fadingRef.current = false;
        fadeTo(1, FADE_MS);
      }, 100);
    };

    el.addEventListener("loadeddata", onLoaded);
    el.addEventListener("timeupdate", onTime);
    el.addEventListener("ended", onEnded);
    return () => {
      el.removeEventListener("loadeddata", onLoaded);
      el.removeEventListener("timeupdate", onTime);
      el.removeEventListener("ended", onEnded);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      playsInline
      preload="auto"
      loop={false}
      className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      style={{ opacity: 0 }}
    />
  );
}

export default function CinematicBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-black" aria-hidden>
      {/* assembly-scroll-linked scale */}
      <div className="scroll-assembly absolute inset-0">
        <FadingVideo src={HERO} />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/80" />
    </div>
  );
}
