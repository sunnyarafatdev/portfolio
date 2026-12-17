"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { DesignItem } from "@/data/work";
import { ChevronLeft, ChevronRight, CloseIcon } from "../Icons";

/**
 * Image grid + accessible lightbox built on the native <dialog> element:
 * focus is trapped and restored, Esc closes, ←/→ move between images.
 */
export default function DesignGallery({ items }: { items: DesignItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number, opener: HTMLButtonElement) => {
    openerRef.current = opener;
    setIndex(i);
  };
  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (index !== null && d && !d.open) d.showModal();
  }, [index]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onClose = () => {
      setIndex(null);
      openerRef.current?.focus();
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const current = index !== null ? items[index] : null;

  return (
    <>
      <ul className="columns-2 md:columns-3 gap-4 [&>li]:mb-4">
        {items.map((item, i) => (
          <li key={item.src} className="break-inside-avoid">
            <button
              type="button"
              onClick={(e) => open(i, e.currentTarget)}
              className="group block w-full overflow-hidden rounded-xl bg-surface border border-line text-left"
              aria-label={`Open ${item.title} in full size`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes="(max-width: 768px) 46vw, 380px"
                loading="lazy"
                className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="block px-3 py-2.5 text-sm font-medium">
                {item.title}
                {item.client && <span className="block text-xs text-muted font-normal">{item.client}</span>}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.title : "Image viewer"}
        className="m-auto w-full max-w-5xl bg-transparent p-4 text-white backdrop:backdrop-blur-sm"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current && (
          <figure className="relative">
            <div className="flex justify-end mb-3">
              <button type="button" onClick={close} className="p-2 rounded-full bg-white/10 hover:bg-white/20" aria-label="Close">
                <CloseIcon />
              </button>
            </div>
            <Image
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="mx-auto max-h-[75vh] w-auto h-auto rounded-lg"
            />
            <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm">
              <span>
                {current.title}
                {current.client && <span className="text-white/70"> · {current.client}</span>}
              </span>
              {items.length > 1 && (
                <span className="flex items-center gap-2">
                  <button type="button" onClick={() => step(-1)} className="p-2 rounded-full bg-white/10 hover:bg-white/20" aria-label="Previous image">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="font-mono text-xs text-white/70" aria-live="polite">
                    {index! + 1} / {items.length}
                  </span>
                  <button type="button" onClick={() => step(1)} className="p-2 rounded-full bg-white/10 hover:bg-white/20" aria-label="Next image">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </span>
              )}
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
