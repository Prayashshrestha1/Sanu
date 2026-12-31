import { Heart } from "lucide-react";

export function Divider() {
  return (
    <div className="flex items-center justify-center gap-3 text-primary" aria-hidden="true">
      <span className="h-px w-12 bg-blush" />
      <Heart className="size-3.5 fill-current" />
      <span className="h-px w-12 bg-blush" />
    </div>
  );
}
