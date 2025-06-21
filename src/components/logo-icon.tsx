import { cn } from "@/lib/utils"

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      aria-hidden="true"
      fill="none"
      stroke="hsl(var(--primary))"
      strokeWidth="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 51.5L40.5 72L80 32" />
    </svg>
  );
}
