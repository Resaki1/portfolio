"use client";

import dynamic from "next/dynamic";
import "./HeroBackground.css";

const pause = () => new Promise((resolve) => setTimeout(resolve));

// The shader engine is over 1 MB of JavaScript. Loading it in steps, with a
// pause after each, keeps it from blocking the page in one long task.
async function loadHeroShader() {
  try {
    await import("shaders/std/wgsl");
    await pause();
    await import("shaders/core/SolidColor");
    await pause();
    await import("shaders/core/SineWave");
    await pause();
    await import("shaders/core/Liquify");
    await pause();
    return (await import("./HeroShader")).default;
  } catch {
    // The background is decorative, so the page works without it.
    return () => null;
  }
}

const HeroShader = dynamic(loadHeroShader, { ssr: false });

export default function HeroBackground() {
  return (
    <div className="hero-background">
      <HeroShader />
    </div>
  );
}
