import { createFileRoute, Link } from "@tanstack/react-router";
import { HelpCircle, Sliders } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: [
      { title: "Frequently Asked Questions — Clean Pet Store Template" },
      {
        name: "description",
        content:
          "Answers covering delivery thresholds, return policies, multi-pet categories, bilingual Arabic RTL support, and demo checkout behavior.",
      },
      { property: "og:title", content: "Frequently Asked Questions — Clean Pet Store Template" },
      {
        property: "og:description",
        content: "Storefront FAQ covering shipping, returns, customization, and care guides.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  const { locale, storeConfig, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const thresholdFormatted = formatPrice(storeConfig.localization.freeShippingThreshold);
  const stdFeeFormatted = formatPrice(storeConfig.localization.standardShippingFee);

  const items = [
    {
      id: "delivery",
      q: isAr
        ? "كيف يتم احتساب التوصيل المجاني ورسوم الشحن؟"
        : "How are delivery fees and free shipping calculated?",
      a: isAr
        ? `تتأهل الطلبات التي تبلغ قيمتها ${thresholdFormatted} أو أكثر للتوصيل المحلي المجاني داخل نطاق المتجر، بينما تُحتسب رسوم قدرها ${stdFeeFormatted} للطلبات الأقل. يمكن تعديل هذه القيم في أي وقت من صفحة تخصيص المتجر.`
        : `Orders meeting ${thresholdFormatted} or more qualify for complimentary local delivery within the store city; orders below that carry a configured ${stdFeeFormatted} fee. Store owners can adjust both thresholds in Store Customizer.`,
    },
    {
      id: "categories",
      q: isAr
        ? "ما الحيوانات والأقسام التي يغطيها المتجر؟"
        : "Which pet categories can this storefront support?",
      a: isAr
        ? "يدعم القالب أقسام القطط، الكلاب، الطيور، الأسماك والأحواض، الحيوانات الصغيرة، التغذية، الألعاب، الإكسسوارات، العناية الصحية، التجميل والاستحمام، والأقفاص والمساكن — مع إمكانية إخفاء أو تفعيل أي قسم حسب نشاط المتجر."
        : "The storefront supports Cats, Dogs, Birds, Fish & Aquatics, Small Pets, Food, Toys, Accessories, Care, Grooming, and Cages — and each category can be toggled on or off per business type.",
    },
    {
      id: "returns",
      q: isAr ? "ما هي سياسة الاسترجاع والاستبدال؟" : "What is the return and exchange policy?",
      a: storeConfig.policies.returns[locale],
    },
    {
      id: "languages",
      q: isAr
        ? "هل يدعم المتجر اللغة العربية (RTL) والإنجليزية معاً؟"
        : "Does the storefront support Arabic RTL and English LTR?",
      a: isAr
        ? "نعم، جميع الصفحات والفلاتر والبطاقات مصممة لتعمل بسلاسة باتجاه اليمين إلى اليسار (RTL) للعربية ومن اليسار إلى اليمين (LTR) للإنجليزية مع دعم عملات متعددة."
        : "Yes, every route, filter drawer, header, and product page adapts automatically between Arabic RTL and English LTR, with configurable display currencies (SAR, AED, USD).",
    },
    {
      id: "demo",
      q: isAr
        ? "هل الطلبات والدفع عبر هذه النسخة حقيقية أم للمعاينة؟"
        : "Are checkout orders and payments processed in real time?",
      a: isAr
        ? "هذه المرحلة واجهة أمامية متكاملة للمعاينة والعرض؛ حيث تُحفظ السلة والمفضلة وسجل الطلبات التجريبي وإعدادات التخصيص محلياً في متصفحك فقط دون خصم أي مبالغ مالية."
        : "This frontend template runs in preview mode: cart items, wishlists, demo order tracking records, and store customization settings stay locally in your browser with no live payment or backend submission.",
    },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[{ label: t.nav.home, to: "/" }, { label: isAr ? "الأسئلة الشائعة" : "FAQ" }]}
      />

      <header className="max-w-3xl space-y-3 border-b border-border pb-8">
        <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary">
          <HelpCircle className="h-4 w-4" aria-hidden="true" />
          <span>{storeConfig.identity.name[locale]}</span>
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "الأسئلة الشائعة والدعم" : "Frequently Asked Questions"}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
          {isAr
            ? "إجابات سريعة حول التوصيل، الاسترجاع، تخصيص الأقسام، وتجربة العرض باللغتين."
            : "Quick answers covering delivery rules, returns, store customization, and bilingual browsing."}
        </p>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <div className="rounded-2xl border border-border bg-card px-6 py-2 lg:col-span-8">
          <Accordion type="single" collapsible defaultValue="delivery">
            {items.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-border">
                <AccordionTrigger className="py-5 text-start text-base font-medium text-foreground hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <aside className="space-y-4 rounded-2xl border border-border bg-surface p-6 lg:col-span-4">
          <h2 className="font-display text-lg font-semibold text-foreground">
            {isAr ? "هل تحتاج مساعدة إضافية؟" : "Need more assistance?"}
          </h2>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {isAr
              ? "يمكنك التواصل مع المتجر أو تعديل الأسئلة والسياسات مباشرة عبر أداة التخصيص."
              : "Reach out via the Contact page or configure store rules live in Store Customizer."}
          </p>
          <div className="flex flex-col gap-2.5 pt-1">
            <Button
              asChild
              className="h-11 bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <Link to="/contact" className="gap-2">
                <WhatsAppIcon
                  className="h-4 w-4 shrink-0 text-primary-foreground"
                  aria-hidden="true"
                />
                <span>{isAr ? "صفحة التواصل" : "Contact Store"}</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-11 bg-background">
              <Link to="/store-settings" className="gap-2">
                <Sliders className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{isAr ? "تخصيص القالب" : "Store Customizer"}</span>
              </Link>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
