import { cn } from "@/lib/utils";
import Image from "next/image";
import LogoImage from "@/components/ui/logo.png";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src={LogoImage}
      alt="Ovious Logo"
      width={128}
      height={128}
      className={cn(className)}
    />
  );
}
