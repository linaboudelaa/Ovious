import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn("w-10 h-10", className)}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" fill="hsl(var(--primary))" />
      <circle cx="12" cy="12" r="5" fill="hsl(var(--background))" />
    </svg>
  );
}
