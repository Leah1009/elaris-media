const TONES = {
  chocolate: "text-chocolate/70",
  cream: "text-cream-soft/70",
  gold: "text-gold",
};

export default function Eyebrow({
  children,
  className = "",
  tone = "chocolate",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: keyof typeof TONES;
}) {
  return (
    <span className={`inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.28em] ${TONES[tone]} ${className}`}>
      <span className="h-1.5 w-1.5 shrink-0 bg-ink" aria-hidden />
      {children}
    </span>
  );
}
