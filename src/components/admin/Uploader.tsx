"use client";

import { useState } from "react";
import { api } from "./api";

export type Uploaded = { url: string; width?: number; height?: number };

const imageSize = (file: File) =>
  new Promise<{ width: number; height: number }>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
      URL.revokeObjectURL(img.src);
    };
    img.onerror = () => reject(new Error("Could not read this image."));
    img.src = URL.createObjectURL(file);
  });

export default function Uploader({
  label,
  value,
  onChange,
  accept = "image",
  required,
}: {
  label: string;
  value?: string;
  onChange: (v: Uploaded | null) => void;
  accept?: "image" | "pdf";
  required?: boolean;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const id = `up-${label.replace(/\W+/g, "-").toLowerCase()}`;

  async function pick(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const size = accept === "image" ? await imageSize(file) : undefined;
      const form = new FormData();
      form.append("file", file);
      form.append("accept", accept);
      const { url } = await api<{ url: string }>("/api/admin/upload", { method: "POST", body: form });
      onChange({ url, ...size });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold mb-1.5">
        {label} {required && <span className="text-rose-700">*</span>}
      </label>
      <div className="flex items-center gap-4">
        {value && accept === "image" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="w-20 h-20 rounded-lg object-cover border border-line bg-surface" />
        )}
        {value && accept === "pdf" && (
          <a href={value} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-brand-strong underline">
            Current PDF
          </a>
        )}
        <div className="flex flex-col gap-2">
          <input
            id={id}
            type="file"
            accept={accept === "pdf" ? "application/pdf" : "image/jpeg,image/png,image/webp,image/gif"}
            disabled={busy}
            onChange={(e) => pick(e.target.files?.[0])}
            className="text-sm file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-white file:font-semibold"
          />
          {value && !required && (
            <button type="button" onClick={() => onChange(null)} className="self-start text-xs text-rose-700 underline">
              Remove
            </button>
          )}
        </div>
      </div>
      {busy && <p className="mt-1 text-sm text-muted">Uploading…</p>}
      {error && <p className="mt-1 text-sm text-rose-700">{error}</p>}
    </div>
  );
}
