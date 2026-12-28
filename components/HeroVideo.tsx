"use client";

import { useEffect, useRef, useState } from "react";
import { sitePath } from "@/lib/site-path";

export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const soundEnabledByUser = useRef(false);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    let active = true;
    player.muted = false;
    void player.play().catch(() => {
      if (!active) return;
      player.muted = true;
      setMuted(true);
      void player.play().catch(() => {});
    });
    return () => { active = false; };
  }, []);

  function repeatVideo() {
    const player = video.current;
    if (!player) return;
    player.muted = !soundEnabledByUser.current;
    setMuted(player.muted);
    player.loop = true;
    player.currentTime = 0;
    void player.play().catch(() => {});
  }

  function toggleSound() {
    const player = video.current;
    if (!player) return;
    const nextMuted = !player.muted;
    soundEnabledByUser.current = !nextMuted;
    player.muted = nextMuted;
    setMuted(nextMuted);
    void player.play().catch(() => {});
  }

  return (
    <div className="hero-video-panel">
      <div className="cinematic-background hero-video-background" aria-hidden="true">
        <video
          ref={video}
          src={sitePath("assets/store-introduction-selected.mp4")}
          poster={sitePath("assets/store-introduction-selected-poster.jpg")}
          width={1280}
          height={720}
          autoPlay
          playsInline
          preload="auto"
          onEnded={repeatVideo}
        />
      </div>
      <button className="hero-sound-toggle" type="button" onClick={toggleSound} aria-label={muted ? "영상 소리 켜기" : "영상 소리 끄기"}>
        <span aria-hidden="true">{muted ? "🔇" : "🔊"}</span>
        {muted ? "소리를 켜세요" : "소리 끄기"}
      </button>
    </div>
  );
}
