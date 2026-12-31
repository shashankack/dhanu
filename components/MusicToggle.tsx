"use client";

import { Music, Pause } from "lucide-react";
import { useRef, useState } from "react";
import { music } from "@/data/content";

/** Off until she presses it. Hidden if the song can't be loaded. */
export default function MusicToggle() {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) return null;

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      el.volume = 0.4;
      el.play().catch(() => setFailed(true));
    } else {
      el.pause();
    }
  };

  return (
    <>
      <audio
        ref={audio}
        src={music.src}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? music.pauseLabel : music.playLabel}
        aria-pressed={playing}
        className="print fixed right-4 bottom-4 z-40 flex size-12 cursor-pointer items-center justify-center rounded-full"
      >
        {playing ? <Pause size={18} aria-hidden="true" /> : <Music size={18} aria-hidden="true" />}
      </button>
    </>
  );
}
