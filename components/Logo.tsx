import Link from "next/link";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

export function Logo({ size = "md" }: LogoProps) {
  const sizes = {
    sm: { kenton: "text-xl", software: "text-base" },
    md: { kenton: "text-2xl", software: "text-xl" },
    lg: { kenton: "text-4xl", software: "text-3xl" },
  };

  const s = sizes[size];

  return (
    <Link href="/" className="flex items-center gap-2 group">
      <span className={`${s.kenton} font-black gold-text tracking-tight`}>
        Kenton
      </span>
      <span className={`${s.software} font-bold text-textMain tracking-tight`}>
        Software
      </span>
    </Link>
  );
}