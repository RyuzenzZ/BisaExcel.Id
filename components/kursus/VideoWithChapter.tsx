"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { PlayCircle } from "lucide-react";

import { cn } from "@/lib/utils";
import type { Chapter } from "@/lib/kursus";

interface VideoWithChapterProps {
  youtubeId: string | null;
  chapters: Chapter[];
  seekToSecond: number | null;
  activeChapterIndex: number;
  onActiveChapterChange: (index: number) => void;
  onChapterSelect: (chapter: Chapter, index: number) => void;
}

interface YouTubePlayer {
  getCurrentTime: () => number;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  playVideo: () => void;
  destroy: () => void;
}

interface YouTubeWindow {
  Player: new (
    elementId: string,
    config: {
      host: string;
      videoId: string;
      playerVars: Record<string, number | string>;
    },
  ) => YouTubePlayer;
}

declare global {
  interface Window {
    YT?: YouTubeWindow;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function VideoWithChapter({
  youtubeId,
  chapters,
  seekToSecond,
  activeChapterIndex,
  onActiveChapterChange,
  onChapterSelect,
}: VideoWithChapterProps) {
  const rawId = useId();
  const elementId = useMemo(
    () => `youtube-player-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`,
    [rawId],
  );
  const playerRef = useRef<YouTubePlayer | null>(null);
  const lastSeekRef = useRef<number | null>(null);
  const activeChapterIndexRef = useRef(activeChapterIndex);
  const onActiveChapterChangeRef = useRef(onActiveChapterChange);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    activeChapterIndexRef.current = activeChapterIndex;
    onActiveChapterChangeRef.current = onActiveChapterChange;
  }, [activeChapterIndex, onActiveChapterChange]);

  useEffect(() => {
    if (!youtubeId) {
      return;
    }

    let isMounted = true;

    const createPlayer = () => {
      if (!isMounted || !window.YT || playerRef.current) {
        return;
      }

      playerRef.current = new window.YT.Player(elementId, {
        host: "https://www.youtube-nocookie.com",
        videoId: youtubeId,
        playerVars: {
          modestbranding: 1,
          rel: 0,
          enablejsapi: 1,
        },
      });
      setIsReady(true);
    };

    if (window.YT?.Player) {
      createPlayer();
    } else {
      const existingScript = document.getElementById("youtube-iframe-api");
      window.onYouTubeIframeAPIReady = createPlayer;

      if (!existingScript) {
        const script = document.createElement("script");
        script.id = "youtube-iframe-api";
        script.src = "https://www.youtube.com/iframe_api";
        document.body.appendChild(script);
      }
    }

    return () => {
      isMounted = false;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [elementId, youtubeId]);

  useEffect(() => {
    if (!isReady || seekToSecond === null || seekToSecond === lastSeekRef.current) {
      return;
    }

    playerRef.current?.seekTo(seekToSecond, true);
    playerRef.current?.playVideo();
    lastSeekRef.current = seekToSecond;
  }, [isReady, seekToSecond]);

  useEffect(() => {
    if (!isReady || chapters.length === 0) {
      return;
    }

    const interval = window.setInterval(() => {
      const currentTime = playerRef.current?.getCurrentTime() ?? 0;
      const nextActiveIndex = chapters.findIndex(
        (chapter) =>
          currentTime >= chapter.start_sec && currentTime <= chapter.end_sec,
      );

      if (
        nextActiveIndex >= 0 &&
        nextActiveIndex !== activeChapterIndexRef.current
      ) {
        onActiveChapterChangeRef.current(nextActiveIndex);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [chapters, isReady]);

  if (!youtubeId) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-lg bg-brand-light text-brand">
        <PlayCircle className="size-12" />
      </div>
    );
  }

  return (
    <div>
      <div className="overflow-hidden rounded-lg border border-emerald-300/15 bg-black shadow-2xl shadow-black/30">
        <div className="aspect-video">
          <div id={elementId} className="h-full w-full" />
        </div>
      </div>

      <div className="premium-glass mt-4 rounded-lg p-4 lg:hidden">
        <h2 className="font-heading text-sm font-bold text-white">
          Chapter
        </h2>
        <ChapterButtons
          chapters={chapters}
          activeChapterIndex={activeChapterIndex}
          onChapterSelect={onChapterSelect}
        />
      </div>
    </div>
  );
}

export function ChapterButtons({
  chapters,
  activeChapterIndex,
  onChapterSelect,
}: {
  chapters: Chapter[];
  activeChapterIndex: number;
  onChapterSelect: (chapter: Chapter, index: number) => void;
}) {
  return (
    <div className="mt-3 grid gap-2">
      {chapters.map((chapter, index) => (
        <button
          key={`${chapter.title}-${chapter.start_sec}`}
          type="button"
          onClick={() => onChapterSelect(chapter, index)}
          className={cn(
            "rounded-lg border px-3 py-3 text-left text-sm transition",
            activeChapterIndex === index
              ? "border-lime-300/40 bg-lime-300/10 text-lime-100"
              : "border-white/10 bg-white/[0.04] text-white/75 hover:border-emerald-300/30 hover:bg-white/[0.07]",
          )}
        >
          <span className="block font-semibold">{chapter.title}</span>
          <span className="mt-1 block text-xs text-white/45">
            {formatTime(chapter.start_sec)} sampai {formatTime(chapter.end_sec)}
          </span>
        </button>
      ))}
    </div>
  );
}

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
}
