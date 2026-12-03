import { useState } from "react";
import { Feather } from "lucide-react";
import { cn } from "@/lib/utils";

interface StoreImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function StoreImage({
  src,
  alt,
  className,
  priority = false,
  fallbackLabel,
}: StoreImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          "flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface via-surface-strong to-secondary/50 p-4 text-center text-muted-foreground",
          className,
        )}
      >
        <Feather className="h-7 w-7 text-primary/70" aria-hidden="true" />
        <span className="line-clamp-2 max-w-[14rem] text-xs font-medium text-foreground/75">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
