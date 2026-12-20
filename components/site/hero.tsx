"use client";

import { useEffect, useRef, useState } from "react";
import { Anton } from "next/font/google";
import { Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { site } from "@/lib/site";
import { embedUrl, thumbnail, videos } from "@/lib/videos";
import { usePlayer, usePlayerActive } from "./player";
import styles from "./hero.module.css";

const display = Anton({ weight: "400", subsets: ["latin"] });
const reel = videos.find((video) => video.featured) ?? videos[0];
const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
const clock = (s: number) => `${pad(s / 60)}:${pad(s % 60)}`;

export function Hero() {
  const open = usePlayer();
  const active = usePlayerActive();
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [duration, setDuration] = useState(0);
  const [time, setTime] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (!el || !reel.preview) return;
    // Metadata can arrive before React attaches its event handlers.
    const syncDuration = () => {
      if (Number.isFinite(el.duration)) setDuration(el.duration);
    };
    syncDuration();
    el.addEventListener("durationchange", syncDuration);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reduce.matches) el.play().catch(() => {}); // Autoplay may be blocked.
    const pause = () => el.pause();
    reduce.addEventListener("change", pause);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause();
    });
    observer.observe(el);
    const syncControls = () => { el.controls = document.fullscreenElement === el; };
    el.addEventListener("fullscreenchange", syncControls);
    return () => {
      observer.disconnect();
      el.removeEventListener("durationchange", syncDuration);
      el.removeEventListener("fullscreenchange", syncControls);
      reduce.removeEventListener("change", pause);
    };
  }, []);

  useEffect(() => {
    if (active) video.current?.pause();
  }, [active]);

  const watch = () => open(reel);

  function fullscreen() {
    const el = video.current;
    if (!el?.requestFullscreen || !document.fullscreenEnabled) return watch();
    el.requestFullscreen().catch(watch);
  }

  const [first, ...last] = site.name.split(" ");
  const length = embedUrl(reel) ? reel.duration : duration ? clock(duration) : null;

  return (
    <section className={styles.hero} aria-label="Showreel">
      <video
        ref={video}
        className={styles.film}
        src={reel.preview}
        poster={reel.poster ?? thumbnail(reel) ?? undefined}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        aria-label="Showreel preview"
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onError={() => setFailed(true)}
      />
      <div>
        <p className="flex items-center gap-4 font-mono text-[clamp(.8rem,1.28vw,1.5rem)] font-medium tracking-wider uppercase">
          <span className="h-1 w-[max(2rem,3.4vw)] bg-rec" /> Video editor &nbsp;/&nbsp; UK
        </p>
        <h1 className={`${display.className} ${styles.name}`}>
          {first}<br />{last.join(" ")}<span aria-hidden="true" />
        </h1>
        <button type="button" onClick={watch} className="group flex items-center gap-[max(12px,1vw)] text-[clamp(1rem,1.58vw,2rem)] font-semibold tracking-tight">
          <span className="grid size-[clamp(48px,4.2vw,90px)] place-items-center rounded-full bg-rec motion-safe:transition-transform group-hover:scale-110">
            <Play className="ml-1 size-[43%] fill-white" strokeWidth={1} />
          </span>
          Watch showreel
          {length && <span className="border-l border-white/70 pl-[max(12px,1.4vw)] font-mono text-[.78em] font-normal tracking-wider text-white/80">{length}</span>}
        </button>
      </div>
      {reel.preview && !failed && (
        <div className={styles.controls} role="group" aria-label="Preview controls">
          <button type="button" aria-label={playing ? "Pause preview" : "Play preview"} onClick={() => {
            const el = video.current;
            if (el?.paused) el.play().catch(watch);
            else el?.pause();
          }}>
            {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
          </button>
          <span className="font-mono text-[clamp(.75rem,1.1vw,1.4rem)] tracking-wider" aria-hidden="true">
            00:{clock(time)}:{pad((time % 1) * 25)}
          </span>
          <input
            type="range" aria-label="Seek preview" min="0" max={duration || 1} step="0.04"
            value={time} disabled={!duration} aria-valuetext={clock(time)}
            style={{ backgroundSize: `${duration ? time / duration * 100 : 0}% 3px, 100% 3px` }}
            onChange={(event) => {
              const seconds = event.currentTarget.valueAsNumber;
              if (video.current) video.current.currentTime = seconds;
              setTime(seconds);
            }}
          />
          <button type="button" aria-label={muted ? "Unmute preview" : "Mute preview"} onClick={() => setMuted(!muted)}>
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
          <button type="button" aria-label="Full screen preview" onClick={fullscreen}><Maximize /></button>
        </div>
      )}
    </section>
  );
}
