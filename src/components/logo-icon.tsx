import { cn } from "@/lib/utils";
import Image from "next/image";

// The logo has been converted to a self-contained Data URI
// to avoid external dependencies and ensure it loads reliably.
const logoDataUri = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAAXNSR0IArs4c6QAAAXRJREFUeJ7t2s1twjAQgOEuQJd0A3SCdIOu0A3SCTpBJ+gG6AboBOkEHUAb0EnQSkkSkv5IONnE+ScQ2v98gIT8DxC+cAD+BwCUMoA8jJ8pAD+nA8jD+CEF4KeUAeRh/HwB+AE9I/A/gBHwD8AC/B8g4E8DKE1Qp+wX4Yl7QBC/jP/5eAD8M4D8X4bYgOQg8t+G2IAskB1EjxZiC5Ib2UeWLUIsINPRe6T0YfEB+WjM7oYQW5A8RE+asAWyA/LoCFtQWZC9yKNibEEyIx+lT4mxBcmu7CPLliE2IGH0eCUiYwHyYCy7G0JsQXIhfWbCFsgOyKMTtqE0IOuRR8XYgmRGPhVfCTEWkKnofZK+OLbH99I2xO6F2ALIgexB5BPiCbEFiYfsmzZtQRcgG/I8xQ/rY+8x8iLPAeQBZF/IZ2Tf9iA2QA5kL5FvyGNsQfIjH78tAClD+C+A8An4AfgG3wG+s62a3kUAAAAASUVORK5CYII=";

export function LogoIcon({ className }: { className?: string }) {
  return (
    <Image
      src={logoDataUri}
      alt="Ovious Logo"
      width={64}
      height={64}
      className={cn("h-8 w-8", className)}
    />
  );
}
