import Image from 'next/image';
import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
       <Image
          src="https://placehold.co/100x100.png"
          data-ai-hint="company logo"
          alt="Ovious Logo"
          fill
          className="object-contain"
       />
    </div>
  );
}
