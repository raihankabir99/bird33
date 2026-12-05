import { createFileRoute, Link } from "@tanstack/react-router";
import { AlertCircle, HeartPulse, ShieldCheck, Stethoscope, Wind } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { PRODUCTS } from "@/data/catalog";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { CategoryDisabledNotice } from "@/components/CategoryDisabledNotice";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/bird-health")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: {
        en: "Bird Health & Wellness Information",
        ar: "معلومات صحة الطيور والوقاية اليومية",
      },
      description: {
        en: "Educational overview of daily avian hygiene, safe home environments, and warning signs requiring qualified veterinary care.",
        ar: "معلومات تثقيفية عامة حول النظافة اليومية للطيور وسلامة البيئة المنزلية والمؤشرات التي تستدعي طبيباً بيطرياً.",
      },
    }),
  }),
  component: BirdHealthPage,
});

function BirdHealthPage() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  if (!storeConfig.appearance.enabledCategories.includes("birds")) {
    return (
      <CategoryDisabledNotice sectionNameEn="Bird Health Guide" sectionNameAr="دليل صحة الطيور" />
    );
  }

  const pillars = [
    {
      icon: ShieldCheck,
      title: isAr ? "النظافة اليومية للقفص" : "Daily Habitat Hygiene",
      body: isAr
        ? "تبديل بطانة الدرج يومياً وغسل أوعية الطعام والماء يقلل من تراكم البكتيريا والرطوبة الزائدة."
        : "Daily tray liner changes and warm-water bowl washing prevent bacterial buildup and maintain crisp air quality.",
    },
    {
      icon: Wind,
      title: isAr ? "سلامة الهواء والبيئة المنزلية" : "Air Quality & Household Safety",
      body: isAr
        ? "إبعاد الطيور عن أبخرة الطبخ، العطور المركزة، البخور القريب، وتيارات التكييف المباشرة."
        : "Keep cages clear of kitchen fumes, aerosols, heavy incense smoke, and direct cold air-conditioning drafts.",
    },
    {
      icon: HeartPulse,
      title: isAr ? "الراحة وساعات النوم" : "Restful Sleep & Calm Routine",
      body: isAr
        ? "تحتاج معظم الببغاوات إلى 10 – 12 ساعة من الهدوء الليلي في غرفة هادئة بعيدة عن الإضاءة الساطعة."
        : "Most companion parrots benefit from 10–12 hours of quiet, darkened rest each night to regulate mood and immunity.",
    },
  ];

  const warningSigns = isAr
    ? [
        "خمول مستمر أو نفش للريش والجلوس في قاع القفص",
        "فقدان مفاجئ للشهية أو توقف عن شرب الماء",
        "تغير واضح ومستمر في لون أو قوام الفضلات",
        "صعوبة في التنفس، إفرازات حول الأنف أو العينين",
      ]
    : [
        "Persistent lethargy, fluffed feathers, or sitting at the cage floor",
        "Sudden loss of appetite or refusal of water",
        "Ongoing noticeable changes in dropping color or consistency",
        "Labored breathing, tail bobbing, or nasal/eye discharge",
      ];

  const hiddenSet = new Set(storeConfig.appearance.hiddenProductIds);
  const careProducts = PRODUCTS.filter((p) => p.category === "care" && !hiddenSet.has(p.id));

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "صحة الطيور" : "Bird Health Information" },
        ]}
      />

      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "توعية وقائية عامة" : "Preventive Educational Information"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "معلومات صحة الطيور والوقاية اليومية" : "Bird Health & Wellness Basics"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "أساسيات الملاحظة اليومية، نظافة البيئة المحيطة، والمؤشرات التي تستدعي استشارة طبيب بيطري مختص فوراً."
            : "Core daily observation habits, clean environment standards, and key signs that warrant prompt veterinary attention."}
        </p>
      </header>

      {/* Medical Disclaimer */}
      <div className="mt-8 flex items-start gap-3 rounded-2xl border border-primary/25 bg-surface p-5">
        <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <div className="space-y-1 text-sm">
          <p className="font-semibold text-foreground">
            {isAr ? "إخلاء مسؤولية تثقيفي مهم" : "Important Educational Disclaimer"}
          </p>
          <p className="leading-relaxed text-muted-foreground">
            {isAr
              ? "هذه الصفحة مخصصة للتوعية العامة فقط ولا تقدم تشخيصاً طبياً أو بديلاً عن الفحص البيطري. لا تصف أي أدوية بشرية أو علاجات غير موصوفة من طبيب بيطري مختص."
              : "This page shares general wellness education only and does not diagnose conditions or replace a licensed avian veterinarian. Never administer unprescribed medications."}
          </p>
        </div>
      </div>

      {/* Pillars */}
      <section className="mt-8 grid gap-6 md:grid-cols-3">
        {pillars.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="space-y-3 rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-display text-xl font-semibold text-foreground">{item.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </div>
          );
        })}
      </section>

      {/* Signs to See a Vet */}
      <section className="mt-10 grid items-center gap-6 rounded-2xl border border-border bg-surface p-6 lg:grid-cols-12 lg:p-8">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex items-center gap-2 text-destructive">
            <AlertCircle className="h-5 w-5" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {isAr ? "مؤشرات تستدعي مراجعة الطبيب البيطري" : "Signs That Require a Veterinarian"}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-foreground">
            {warningSigns.map((sign) => (
              <li key={sign} className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-destructive"
                  aria-hidden="true"
                />
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="space-y-3 rounded-xl border border-border bg-card p-5 lg:col-span-4">
          <h3 className="text-base font-semibold text-foreground">
            {isAr ? "البحث عن عيادة بيطرية" : "Nearby Veterinary Care"}
          </h3>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {isAr
              ? "استعرض صفحة دليل العيادات البيطرية للتحقق من حالة الربط المستقبلي لبيانات المواقع."
              : "Check the Veterinary Clinics directory page for the upcoming clinic & location integration."}
          </p>
          <Button
            asChild
            className="h-10 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
          >
            <Link to="/veterinary-clinics">
              {isAr ? "صفحة العيادات البيطرية" : "View Veterinary Clinics"}
            </Link>
          </Button>
        </div>
      </section>

      {/* Care & Travel Essentials */}
      <section className="mt-14 border-t border-border pt-12">
        <h2 className="font-display text-2xl font-semibold text-foreground">
          {isAr ? "مستلزمات العناية والتنقل الآمن" : "Hygiene & Travel Essentials"}
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {careProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
