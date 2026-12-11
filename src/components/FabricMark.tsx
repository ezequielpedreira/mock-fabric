import { cn } from "@/lib/utils";

interface FabricMarkProps {
  className?: string;
}

export function FabricMark({ className }: FabricMarkProps) {
  return (
    <img
      src="/mock-fabric-logo.png"
      alt=""
      aria-hidden="true"
      className={cn("h-8 w-8 object-contain", className)}
    />
  );
}
