"use client";

import { useState, FormEvent } from "react";
import { api } from "./api";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const els = e.currentTarget.elements;
    const password = (els.namedItem("password") as HTMLInputElement).value;
    const email = (els.namedItem("email") as HTMLInputElement).value;
    try {
      await api("/api/admin/login", { method: "POST", body: JSON.stringify({ email, password }) });
      window.location.reload();
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="card p-7 sm:p-9 max-w-sm mx-auto">
      <h1 className="font-display font-bold text-2xl">Sign in</h1>
      <label htmlFor="email" className="block text-sm font-semibold mt-6 mb-1.5">
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        required
        autoComplete="username"
        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
      <label htmlFor="password" className="block text-sm font-semibold mt-4 mb-1.5">
        Password
      </label>
      <input
        id="password"
        name="password"
        type="password"
        required
        autoComplete="current-password"
        className="w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20"
      />
      <button type="submit" disabled={busy} className="btn-dark w-full mt-5 disabled:opacity-60">
        {busy ? "Signing in…" : "Sign in"}
      </button>
      <p role="alert" className="mt-3 text-sm text-rose-700 min-h-[1.25rem]">{error}</p>
    </form>
  );
}
