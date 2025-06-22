import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getInitials(name: string): string {
  if (!name) return "";
  const names = name.split(' ');
  const initials = names.map(n => n[0]).join('');
  if (initials.length > 2) {
    return initials.substring(0, 2);
  }
  return initials.toUpperCase();
}
