import { cn } from "@/lib/utils";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={cn(className)}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Ovious Logo"
    >
      <path
        d="M84 68 L84 32 C84 32 70 15 50 15 C30 15 16 32 16 32 L16 68 C16 68 30 85 50 85"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <circle cx="78" cy="50" r="12" fill="#f4b5c1"/>
    </svg>
  );
}
