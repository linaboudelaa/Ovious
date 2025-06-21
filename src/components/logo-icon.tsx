import { cn } from "@/lib/utils";
import Image from "next/image";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      <Image
        src="https://i.imgur.com/gY973S8.png"
        alt="Ovious Logo"
        width={100}
        height={100}
        className="object-contain"
      />
    </div>
  );
}
