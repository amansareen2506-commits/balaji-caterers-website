"use client";

import { useState, useEffect } from "react";
import { Play, X, Sparkles } from "@/components/icons";

interface VideoItem {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl: string;
}

interface VideoGallerySectionProps {
  videos: VideoItem[];
}

export function VideoGallerySection({ videos }: VideoGallerySectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveVideo(null);
      }
    };
    if (activeVideo) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeVideo]);

  const getEmbedUrl = (url: string) => {
    if (url.includes("youtube.com/watch")) {
      const vidId = url.split("v=")[1]?.split("&")[0];
      return `https://www.youtube.com/embed/${vidId}?autoplay=1`;
    }
    if (url.includes("youtu.be/")) {
      const vidId = url.split("youtu.be/")[1]?.split("?")[0];
      return `https://www.youtube.com/embed/${vidId}?autoplay=1`;
    }
    return url;
  };

  const isYouTube = (url: string) => {
    return url.includes("youtube.com") || url.includes("youtu.be");
  };

  if (!videos || videos.length === 0) return null;

  return (
    <section id="videos" className="section border-t border-stone-200 dark:border-stone-800">
      <div className="wrap">
      <div className="max-w-2xl">
        <h2 className="h2">Catering and décor in motion</h2>
        <p className="lead mt-4">Live food stations, grand mandaps and event productions.</p>
      </div>

      {/* Horizontal Scrollable Slider */}
      <div className="mt-8">
        <div className="grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((vid) => (
            <div
              key={vid.id}
              onClick={() => setActiveVideo(vid)}
              className="group block text-left"
            >
              {/* Cover image with play button overlay */}
              <div className="relative aspect-video bg-stone-100 dark:bg-stone-800 overflow-hidden">
                <img
                  src={vid.thumbnailUrl}
                  alt={vid.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-stone-950/25 group-hover:bg-stone-950/35 transition-colors flex items-center justify-center">
                  <Play className="h-6 w-6 text-amber-700" />
                </div>
              </div>

              <div className="mt-4 space-y-1.5">
                <div className="font-bold text-stone-900 dark:text-white text-sm sm:text-base group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors line-clamp-1">
                  {vid.title}
                </div>
                {vid.description && (
                  <p className="text-stone-500 dark:text-stone-400 text-xs line-clamp-2 leading-relaxed">
                    {vid.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Media Player Modal Lightbox */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 bg-stone-950/85 z-50 flex items-center justify-center p-4"
        >
          <div className="relative bg-black rounded-xl w-full max-w-4xl overflow-hidden border border-white/10 aspect-video flex flex-col justify-center">
            {/* Close Button */}
            <button
              onClick={() => setActiveVideo(null)}
              aria-label="Close video modal"
              className="absolute right-4 top-4 p-2.5 rounded-full bg-black/50 text-white hover:bg-black/80 transition-all active:scale-95 z-20 min-w-[44px] min-h-[44px] flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              title="Close Video"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Content */}
            <div className="w-full h-full">
              {isYouTube(activeVideo.videoUrl) ? (
                <iframe
                  src={getEmbedUrl(activeVideo.videoUrl)}
                  title={activeVideo.title}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <video
                  src={activeVideo.videoUrl}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                />
              )}
            </div>
          </div>
        </div>
      )}
      </div>
    </section>
  );
}
