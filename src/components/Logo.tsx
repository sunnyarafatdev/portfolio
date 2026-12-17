import Link from "next/link";

export default function Logo({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="flex items-center gap-2.5 group" aria-label="Arafat Sunny — home">
      <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-accent text-ink font-display font-extrabold text-sm group-hover:rotate-[-6deg] transition-transform">
        AS
      </span>
      <span className="font-display font-bold text-lg tracking-tight text-white">
        Arafat <span className="text-white/70 font-semibold">Sunny</span>
      </span>
    </Link>
  );
}
