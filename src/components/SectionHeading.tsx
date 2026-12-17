export default function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <Tag className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-balance">{title}</Tag>
      {intro && <p className="mt-4 text-muted leading-relaxed">{intro}</p>}
    </div>
  );
}
