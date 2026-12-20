"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import { Reveal } from "./reveal";
import styles from "./edit-preview.module.css";

// Shot boundaries and horizontal focal points in the 25 fps concept montage.
const shots = [
  { start: 0, frame: "sprint", focus: 84 },
  { start: 6, frame: "drive", focus: 42 },
  { start: 8, frame: "launch", focus: 49 },
  { start: 10, frame: "session", focus: 58 },
  { start: 12.76, frame: "drive", focus: 42 },
  { start: 13.52, frame: "launch", focus: 49 },
  { start: 14, frame: "sprint", focus: 84 },
];
const length = 16;
const stages = ["Brief", "First cut", "Feedback", "Delivery"] as const;
const notes = [
  { time: 6, text: "Cut to the tail lights on the beat." },
  { time: 10, text: "Hold on the singer a little longer." },
  { time: 14, text: "Bring the runner back for the loop." },
];
const formats = [
  { label: "16:9", title: "Widescreen", width: 100 },
  { label: "9:16", title: "Vertical", width: 31.640625 },
  { label: "1:1", title: "Square", width: 56.25 },
];

const clock = (t: number) => "00:" + String(Math.floor(t)).padStart(2, "0");

export function EditPreview() {
  const ref = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<typeof stages[number]>("Brief");
  const [format, setFormat] = useState(formats[0]);
  const [time, setTime] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState(false);
  const current = shots.reduce((index, shot, i) => time >= shot.start ? i : index, 0);
  const crop = stage === "Delivery" ? format : null;

  useEffect(() => {
    const video = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  // Keep tight cuts and their vertical crops in sync between timeupdate events.
  useEffect(() => {
    const video = ref.current!;
    if (!playing || !video.requestVideoFrameCallback) return;
    let id: number;
    const syncFrame: VideoFrameRequestCallback = (_, frame) => {
      setTime(frame.mediaTime);
      id = video.requestVideoFrameCallback(syncFrame);
    };
    id = video.requestVideoFrameCallback(syncFrame);
    return () => video.cancelVideoFrameCallback(id);
  }, [playing]);

  function seek(seconds: number) {
    const video = ref.current!;
    video.currentTime = seconds;
    setTime(seconds);
  }

  function toggle() {
    const video = ref.current!;
    if (!video.paused) return video.pause();
    if (video.ended) seek(0);
    video.play().catch((reason) => {
      if (reason.name !== "AbortError") setError(true);
    });
  }

  return (
    <section id="process" className={styles.section} aria-labelledby="process-title">
      <Reveal>
        <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="slate mb-5">Interactive demo · Concept reel</p>
            <h2 id="process-title" className="screen-title">Inside the cut<span className="text-rec">.</span></h2>
          </div>
          <Link href="/contact" className="text-link">Start a project <ArrowUpRight /></Link>
        </div>
      </Reveal>

      <div className={styles.panel}>
        <div className={styles.steps} role="group" aria-label="Editing process">
          {stages.map((name, i) => (
            <button key={name} type="button" aria-pressed={stage === name} aria-controls="stage-detail" onClick={() => setStage(name)}>
              <span>0{i + 1}</span>{name}
              {stage === name && <motion.i layoutId="editing-stage" transition={{ duration: .32 }} />}
            </button>
          ))}
        </div>
        <div className={styles.demo}>
          <div className={styles.viewer}>
            <div className={styles.screen}>
              <video
                ref={ref} src="/portfolio/concept.mp4" poster="/portfolio/sprint.webp" preload="metadata"
                playsInline muted={muted} aria-label="16-second concept montage"
                style={{ width: crop ? crop.width + "%" : "100%", objectFit: crop ? "cover" : "contain", objectPosition: shots[current].focus + "% center" }}
                onTimeUpdate={(e) => {
                  const video = e.currentTarget;
                  if (video.paused || !video.requestVideoFrameCallback) setTime(video.currentTime);
                }}
                onPlay={() => { setPlaying(true); setError(false); }} onPause={() => setPlaying(false)} onError={() => setError(true)}
              />
              {error && <p role="alert">Preview unavailable. Please reload to try again.</p>}
            </div>
            <div className={styles.transport}>
              <span>{clock(time)} <span className="text-white/60">/ 00:16</span></span>
              <div className="flex">
                <button type="button" aria-label="Previous shot" onClick={() => seek(shots[Math.max(0, current - 1)].start)}><SkipBack /></button>
                <button type="button" aria-label={playing ? "Pause montage" : "Play montage"} onClick={toggle}>
                  {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
                </button>
                <button type="button" aria-label="Next shot" onClick={() => seek(shots[(current + 1) % shots.length].start)}><SkipForward /></button>
              </div>
              <button type="button" className="justify-self-end" aria-label={muted ? "Unmute montage" : "Mute montage"} onClick={() => setMuted(!muted)}>
                {muted ? <VolumeX /> : <Volume2 />}
              </button>
            </div>
          </div>

          <div id="stage-detail" className={styles.detail}>
            <div key={stage}>
              {stage === "Brief" && <>
                <p className="slate">Sample brief</p>
                <blockquote>“Open with the runner. Let the city lights lead into the music. Make the ending loop.”</blockquote>
                <p>Before I start cutting, we agree on the audience, the mood and where the film will play.</p>
              </>}
              {stage === "First cut" && <>
                <h3>Finding the rhythm</h3>
                <p>I give the opening shot six seconds, then shorten the cuts as the music builds. Drag through the timeline to see where the pace changes.</p>
                <button type="button" className={styles.jump} onClick={() => { seek(12.76); if (!playing) toggle(); }}>
                  <Play size={16} /> Play the final sequence
                </button>
              </>}
              {stage === "Feedback" && <>
                <h3>Sample review notes</h3>
                <p>Choose a time-stamped note to see the shot it refers to.</p>
                {notes.map(({ time, text }) => (
                  <button type="button" key={time} className={styles.jump} onClick={() => { ref.current?.pause(); seek(time); }}>
                    <span>{clock(time)}</span> {text}
                  </button>
                ))}
              </>}
              {stage === "Delivery" && <>
                <h3>Frame the final cut</h3>
                <p>Try the same sequence in three formats. I adjust the framing for each screen so the subject stays in view.</p>
                <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Preview format">
                  {formats.map((item) => (
                    <button key={item.label} type="button" aria-label={item.title + " " + item.label} aria-pressed={format === item}
                      className={styles.format} onClick={() => setFormat(item)}>{item.label}</button>
                  ))}
                </div>
              </>}
            </div>
          </div>
        </div>

        <div className={styles.timeline}>
          <div className={styles.ruler} aria-hidden="true">
            {[0, 4, 8, 12, 16].map((second) => <span key={second}>{clock(second)}</span>)}
          </div>
          <div className="flex h-12 sm:h-16" aria-hidden="true">
            {shots.map(({ start, frame, focus }, i) => (
              <div key={start} className={styles.clip} data-current={i === current} style={{
                flex: (shots[i + 1]?.start ?? length) - start,
                backgroundImage: `url(/portfolio/${frame}.webp)`, backgroundPosition: focus + "% center",
              }} />
            ))}
          </div>
          <div className={styles.wave} aria-hidden="true" />
          <div aria-hidden="true" className={styles.head} style={{ left: (time / length) * 100 + "%" }} />
          <input type="range" min={0} max={length} step={.04} value={time} aria-label="Scrub concept timeline"
            aria-valuetext={clock(time) + " of 00:16"} onChange={(e) => seek(e.currentTarget.valueAsNumber)} />
        </div>
      </div>
    </section>
  );
}
