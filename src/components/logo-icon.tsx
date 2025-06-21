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
        d="M 85 25 A 35 35 0 1 1 85 75"
        fill="none"
        stroke="hsl(var(--primary))"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M55,58 C55,50 42.5,45 42.5,50 C42.5,45 30,50 30,58 C30,68 42.5,75 42.5,75 C42.5,75 55,68 55,58Z"
        fill="#f4a9bc"
        transform="translate(20, -18) rotate(-15 42.5 60)"
      />
    </svg>
  );
}
