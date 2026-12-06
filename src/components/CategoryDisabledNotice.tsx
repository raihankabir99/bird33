import { ArrowRight, Store } from "lucide-react";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { LocalizedLink } from "@/components/LocalizedLink";

interface CategoryDisabledNoticeProps {
  sectionNameEn: string;
  sectionNameAr: string;
}

export function CategoryDisabledNotice({
  sectionNameEn,
  sectionNameAr,
}: CategoryDisabledNoticeProps) {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";

  return (
    <div className="container-store py-16 lg:py-24">
      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-background text-primary">
          <Store className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-semibold text-foreground">
          {isAr ? `${sectionNameAr} غير مفعّل حالياً` : `${sectionNameEn} Unavailable`}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {isAr
            ? `لا يضم متجر ${storeConfig.identity.name.ar} هذا القسم في التشكيلة الحالية. يمكنك تصفح المنتجات المتوفرة في المتجر.`
            : `${storeConfig.identity.name.en} does not currently carry this category in its active catalog. Explore all available products in the shop.`}
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
          >
            <LocalizedLink to="/shop" search={{}}>
              <span>{isAr ? "تصفح المتجر" : "Browse Shop"}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </LocalizedLink>
          </Button>
          <Button asChild variant="outline" className="h-11 bg-card px-5">
            <LocalizedLink to="/">{isAr ? "الرئيسية" : "Back Home"}</LocalizedLink>
          </Button>
        </div>
      </div>
    </div>
  );
}
