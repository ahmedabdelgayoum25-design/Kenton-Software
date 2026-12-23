"use client";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export function BackButton() {
  const router = useRouter();
  return (
    <button
      onClick={() => router.back()}
      className="inline-flex items-center gap-2 text-textMuted hover:text-primary transition-colors mb-6"
    >
      <ArrowLeft size={18} />
      <span>Back</span>
    </button>
  );
}