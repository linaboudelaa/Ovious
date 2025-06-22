import Image from 'next/image';
import { cn } from "@/lib/utils";
import logoSrc from '@/components/ui/logo.png';

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-10 w-10", className)}>
        <Image
          src={logoSrc}
          alt="FeminaHealth AI Logo"
          fill
          className="object-contain"
        />
    </div>
  );
}
