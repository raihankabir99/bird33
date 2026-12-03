import { Bird, Leaf, PawPrint, Sparkles } from "lucide-react";
import { OFFICIAL_BRAND_LOGO } from "@/config/store-config";
import { useStore } from "@/context/store-context";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-9 w-9 p-0",
  md: "h-10 w-10 p-0",
  lg: "h-12 w-12 p-0",
  xl: "h-16 w-16 p-0",
};

const ICON_SIZE_CLASSES: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
  xl: "h-8 w-8",
};

export function BrandLogo({ size = "md", className }: BrandLogoProps) {
  const { locale, storeConfig } = useStore();
  const { name, logoImageUrl, logoMark, logoMode } = storeConfig.identity;
  const isOfficialLogo = logoImageUrl === OFFICIAL_BRAND_LOGO;

  const altText = locale === "ar" ? `شعار ${name.ar}` : `${name.en} official logo`;

  if (logoMode !== "icon" && logoImageUrl) {
    return (
      <span
        className={cn(
          "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border transition-colors",
          isOfficialLogo
            ? "border-primary/25 bg-primary shadow-xs"
            : "border-border bg-card shadow-xs",
          SIZE_CLASSES[size],
          className,
        )}
      >
        <img
          src={logoImageUrl}
          alt={altText}
          className="h-full w-full object-contain select-none p-0"
          referrerPolicy="no-referrer"
        />
      </span>
    );
  }

  const IconComponent =
    logoMark === "bird"
      ? Bird
      : logoMark === "leaf"
        ? Leaf
        : logoMark === "spark"
          ? Sparkles
          : PawPrint;

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full border border-border bg-surface text-primary p-0",
        SIZE_CLASSES[size],
        className,
      )}
    >
      <IconComponent className={ICON_SIZE_CLASSES[size]} aria-hidden="true" />
    </span>
  );
}
