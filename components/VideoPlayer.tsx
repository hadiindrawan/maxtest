"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface VideoPlayerProps {
  src?: string;
  poster?: string;
  className?: string;
}

/** Shows the poster until the visitor presses play, so the video file is only downloaded on demand. */
export default function VideoPlayer({
  src = "/demo/maxtest-demo.mp4",
  poster = "/demo/maxtest-demo-poster.webp",
  className,
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className={cn("group relative aspect-video w-full overflow-hidden bg-panel", className)}>
      {isPlaying ? (
        <video
          src={src}
          poster={poster}
          controls
          autoPlay
          playsInline
          aria-label="Maxtest demo: an agent drafts test cases, runs the checkout suite and explains the failures. Text and music, no speech."
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          className="absolute inset-0 cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-dark"
          aria-label="Play the 36 second Maxtest demo"
        >
          <Image src={poster} alt="" fill sizes="(min-width: 1152px) 1104px, 100vw" className="object-cover" />
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-lg border-2 border-ink bg-primary sm:h-20 sm:w-20 shadow-[3px_3px_0_var(--color-primary-dark)] transition-transform group-hover:scale-105">
              <svg className="ml-1 h-7 w-7 text-ink sm:h-10 sm:w-10" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
