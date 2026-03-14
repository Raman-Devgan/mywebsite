interface SectionLabelProps {
  children: string;
  className?: string;
}

export function SectionLabel({ children, className = "" }: SectionLabelProps) {
  return (
    <p
      className={`font-mono text-[0.6rem] tracking-[0.4em] text-[#ff003c] uppercase mb-4 ${className}`}
    >
      {"[ "}
      {children}
      {" ]"}
    </p>
  );
}
