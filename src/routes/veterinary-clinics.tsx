import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, Clock, Info, MapPin, Phone, Search, X } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/veterinary-clinics")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: {
        en: "Veterinary Clinics Directory Preview",
        ar: "العيادات البيطرية القريبة (معاينة)",
      },
      description: {
        en: "Frontend interface preview for pet veterinary clinic discovery. Real clinic records will appear after location and clinic data integration.",
        ar: "واجهة مجهزة للبحث عن العيادات البيطرية القريبة، وستظهر السجلات الفعلية بعد ربط خدمة المواقع وقاعدة بيانات العيادات.",
      },
    }),
  }),
  component: VeterinaryClinicsPage,
});

function VeterinaryClinicsPage() {
  const { locale } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [searchQuery, setSearchQuery] = useState("");
  const [city, setCity] = useState("all");

  const cities = [
    { id: "all", label: isAr ? "جميع المدن" : "All Cities" },
    { id: "hofuf", label: isAr ? "الهفوف — الأحساء" : "Al Hofuf — Al-Ahsa" },
    { id: "mubarraz", label: isAr ? "المبرز" : "Al Mubarraz" },
    { id: "dammam", label: isAr ? "الدمام / الخبر" : "Dammam / Khobar" },
    { id: "riyadh", label: isAr ? "الرياض" : "Riyadh" },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "العيادات البيطرية" : "Veterinary Clinics" },
        ]}
      />

      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "واجهة جاهزة للربط المستقبلي" : "Prepared Integration Interface"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "العيادات البيطرية القريبة" : "Nearby Veterinary Clinics"}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "واجهة البحث والخريطة مجهزة مسبقاً لعرض العيادات البيطرية الموثقة بمجرد ربط خدمة المواقع وقاعدة بيانات العيادات."
            : "Search and map interface prepared for verified veterinary clinics once location and clinic directory services are connected."}
        </p>
      </header>

      {/* Search & Location Selector */}
      <div className="mt-8 grid gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-12">
        <div className="relative sm:col-span-7">
          <Search
            className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              isAr ? "ابحث باسم العيادة أو الحي..." : "Search by clinic name or district..."
            }
            aria-label={isAr ? "البحث عن عيادة بيطرية" : "Search veterinary clinics"}
            className="h-11 bg-background ps-9 pe-9"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label={isAr ? "مسح البحث" : "Clear search"}
              className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        <div className="sm:col-span-5">
          <Select value={city} onValueChange={setCity}>
            <SelectTrigger className="h-11 bg-background" aria-label={isAr ? "المدينة" : "City"}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {cities.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Honest Empty Integration State + Map Preview Container */}
      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface text-primary">
                <Info className="h-5 w-5" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {isAr ? "بيانات العيادات غير مربوطة بعد" : "Clinic Directory Pending Integration"}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {isAr
                    ? "سيتم تفعيل البحث عن العيادات البيطرية القريبة فور ربط بيانات المواقع والعيادات المعتمدة."
                    : "Clinic discovery will be available after location and clinic data integration."}
                </p>
                {(searchQuery.trim() || city !== "all") && (
                  <p className="text-xs text-muted-foreground">
                    {isAr
                      ? `التصفية النشطة: ${[
                          city !== "all" ? (cities.find((c) => c.id === city)?.label ?? city) : "",
                          searchQuery.trim() ? `"${searchQuery.trim()}"` : "",
                        ]
                          .filter(Boolean)
                          .join(" · ")} — لا توجد عيادات مربوطة حالياً.`
                      : `Active filter: ${[
                          city !== "all" ? (cities.find((c) => c.id === city)?.label ?? city) : "",
                          searchQuery.trim() ? `"${searchQuery.trim()}"` : "",
                        ]
                          .filter(Boolean)
                          .join(" · ")} — live clinic records are not connected yet.`}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              {(searchQuery.trim() || city !== "all") && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("");
                    setCity("all");
                  }}
                  className="h-10 bg-background"
                >
                  {isAr ? "إعادة ضبط التصفية" : "Reset Filters"}
                </Button>
              )}
              <Button asChild variant="outline" className="h-10 bg-background">
                <Link to="/bird-health">
                  {isAr ? "إرشادات صحة الطيور" : "Read Bird Health Guide"}
                </Link>
              </Button>
              <Button asChild variant="outline" className="h-10 bg-background">
                <Link to="/contact">{isAr ? "تواصل مع المعرض" : "Contact Store Team"}</Link>
              </Button>
            </div>
          </div>

          {/* Reusable Clinic Card Structural Preview */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {isAr
                ? "نموذج تصميم بطاقة العيادة (بدون بيانات وهمية)"
                : "Clinic Card Layout Preview (No Fake Records)"}
            </p>
            <div className="rounded-2xl border border-dashed border-border bg-surface/60 p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-primary">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                    <span className="text-xs font-medium">
                      {isAr ? "حقل اسم العيادة الموثقة" : "Verified Clinic Name Slot"}
                    </span>
                  </div>
                  <p className="text-base font-semibold text-foreground">
                    {isAr
                      ? "بانتظار ربط بيانات العيادات البيطرية"
                      : "Pending clinic directory integration"}
                  </p>
                </div>
                <span className="rounded-md border border-border bg-background px-2.5 py-1 text-xs text-muted-foreground">
                  {isAr ? "نموذج واجهة" : "UI Slot"}
                </span>
              </div>
              <div className="mt-4 grid gap-3 border-t border-border pt-4 text-xs text-muted-foreground sm:grid-cols-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{isAr ? "العنوان والمسافة التقريبية" : "Address & distance"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{isAr ? "ساعات العمل المعتمدة" : "Verified opening hours"}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  <span>{isAr ? "رقم الاتصال المباشر" : "Clinic contact number"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map Preview Container */}
        <aside className="rounded-2xl border border-border bg-surface p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2 pb-4">
            <h2 className="text-base font-semibold text-foreground">
              {isAr ? "منطقة عرض الخريطة" : "Map Container Preview"}
            </h2>
            <span className="text-xs text-muted-foreground">
              {isAr ? "غير مفعل" : "Offline preview"}
            </span>
          </div>
          <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-background p-6 text-center">
            <MapPin className="h-8 w-8 text-primary/70" aria-hidden="true" />
            <p className="mt-3 text-sm font-medium text-foreground">
              {isAr ? "خريطة العيادات البيطرية" : "Interactive Veterinary Map Area"}
            </p>
            <p className="mt-1 max-w-xs text-xs leading-relaxed text-muted-foreground">
              {isAr
                ? "سيتم عرض المواقع الجغرافية فور تفعيل خدمة الخرائط وربط بيانات العيادات."
                : "Map markers and geolocation will appear once map & clinic APIs are integrated."}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
