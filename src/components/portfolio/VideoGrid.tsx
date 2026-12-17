"use client";

import { useState } from "react";
import type { VideoItem } from "@/data/work";
import { PlayIcon } from "../Icons";

const embedUrl = (v: VideoItem) =>
  v.provider === "youtube"
    ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.id)}?autoplay=1&rel=0`
    : `https://drive.google.com/file/d/${encodeURIComponent(v.id)}/preview`;

const thumbUrl = (v: VideoItem) =>
  v.thumbnail ?? (v.provider === "youtube" ? `https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/hqdefault.jpg` : undefined);

/** Shows thumbnails only; the video player loads when the visitor clicks play. */
function VideoTile({ video }: { video: VideoItem }) {
  const [playing, setPlaying] = useState(false);
  const thumb = thumbUrl(video);
  const ratio = video.vertical ? "aspect-[9/16]" : "aspect-video";

  return (
    <figure className="card overflow-hidden">
      <div className={`relative ${ratio} bg-ink`}>
        {playing ? (
          <iframe
            src={embedUrl(video)}
            title={video.title}
            className="absolute inset-0 w-full h-full"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 w-full h-full"
            aria-label={`Play video: ${video.title}`}
          >
            {thumb && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={thumb} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            )}
            <span className="absolute inset-0 bg-ink/30 group-hover:bg-ink/10 transition-colors" />
            <span className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-accent text-ink flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <PlayIcon className="w-7 h-7 ml-1" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="px-4 py-3 text-sm font-medium">
        {video.title}
        {video.client && <span className="block text-xs text-muted font-normal">{video.client}</span>}
      </figcaption>
    </figure>
  );
}

export default function VideoGrid({ items }: { items: VideoItem[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 items-start">
      {items.map((v) => (
        <li key={v.provider + v.id}>
          <VideoTile video={v} />
        </li>
      ))}
    </ul>
  );
}
