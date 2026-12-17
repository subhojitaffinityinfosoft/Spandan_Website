'use client'

type InfoRowProps = {
  label: string;
  value: string | number | undefined;
  valueClass?: string;
};

export default function InfoRow({
  label,
  value,
  valueClass = "",
}: InfoRowProps) {
  return (
    <div
      className="
        flex items-center justify-between
        border-b border-foreground/5
        py-2
      "
    >
      <p className="text-sm text-foreground/60">
        {label}
      </p>

      <p
        className={`
          text-sm font-semibold
          text-foreground
          ${valueClass}
        `}
      >
        {value}
      </p>
    </div>
  );
}