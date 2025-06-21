import { cn } from "@/lib/utils";
import Image from "next/image";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src="/logo.png"
      alt="FeminaHealth AI Logo"
      width={64}
      height={64}
      className={cn("h-8 w-8", className)}
    />
  );
}
