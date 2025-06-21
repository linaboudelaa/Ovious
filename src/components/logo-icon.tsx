import { cn } from "@/lib/utils"

export function LogoIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(className)}
      aria-hidden="true"
    >
      <path
        d="M 77,95 C 36.59,95 12,70.41 12,50 C 12,29.59 36.59,5 77,5 C 80.55,5 83.99,5.28 87.28,5.81 C 63.98,12.23 47,32.34 47,50 C 47,67.66 63.98,87.77 87.28,94.19 C 83.99,94.72 80.55,95 77,95 Z"
        fill="hsl(var(--primary))"
        stroke="none"
      />
      <path
        d="M84,40 C89.52,40 94,44.48 94,50 C94,59.21 85.6,65.79 84,67 C82.4,65.79 74,59.21 74,50 C74,44.48 78.48,40 84,40 Z"
        fill="hsl(var(--accent))"
        stroke="none"
      />
    </svg>
  );
}
