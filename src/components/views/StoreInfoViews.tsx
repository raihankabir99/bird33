import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  HeartHandshake,
  HelpCircle,
  Info,
  Mail,
  MapPin,
  Package,
  Phone,
  Search,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { STORE_MEDIA } from "@/data/catalog";
import { COPY, STORE_BENEFITS } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { BrandLogo } from "@/components/BrandLogo";
import { LocalizedLink } from "@/components/LocalizedLink";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { StoreImage } from "@/components/StoreImage";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function AboutView() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const { identity, business } = storeConfig;

  const benefitIcons = [Truck, ShieldCheck, HeartHandshake, CheckCircle2];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[{ label: t.nav.home, to: "/" }, { label: isAr ? "عن المتجر" : "About Store" }]}
      />

      <section className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-5 lg:col-span-6">
          <div className="flex items-center gap-3">
            <BrandLogo size="lg" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {identity.name[locale]}
              </p>
              <p className="text-xs text-muted-foreground">{identity.tagline[locale]}</p>
            </div>
          </div>
          <h1 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {t.sections.aboutTitle}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {identity.description[locale]}
          </p>
          <p className="text-base leading-relaxed text-muted-foreground">{t.sections.aboutBody2}</p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button
              asChild
              className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            >
              <LocalizedLink to="/shop" search={{}}>
                {t.sections.aboutCta}
              </LocalizedLink>
            </Button>
            <Button asChild variant="outline" className="h-11 bg-card px-6">
              <LocalizedLink to="/contact">{isAr ? "تواصل معنا" : "Contact Us"}</LocalizedLink>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
            <StoreImage
              src={STORE_MEDIA.aboutStore}
              priority
              alt={identity.name[locale]}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Mission & Core Values */}
      <section className="mt-16 border-t border-border pt-14">
        <div className="max-w-xl space-y-2">
          <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
            {t.sections.benefitsTitle}
          </h2>
          <p className="text-sm text-muted-foreground">
            {isAr
              ? "مبادئ نلتزم بها في اختيار المنتجات وخدمة مربي الحيوانات الأليفة."
              : "Core standards guiding how we curate supplies and support companion pet households."}
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STORE_BENEFITS.map((benefit, idx) => {
            const Icon = benefitIcons[idx % benefitIcons.length] ?? ShieldCheck;
            return (
              <div
                key={benefit.id}
                className="space-y-3 rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-foreground">{benefit.title[locale]}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {benefit.body[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visit Store Info */}
      <section className="mt-16 grid items-center gap-6 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-8">
          <div className="flex items-center gap-2 text-primary">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              {business.showContactDetails ? business.city[locale] : identity.name[locale]}
            </span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {t.sections.contactTitle}
          </h2>
          {business.showContactDetails ? (
            <>
              <p className="text-sm text-muted-foreground">{business.address[locale]}</p>
              <p className="text-sm text-muted-foreground">{business.hours[locale]}</p>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">{identity.tagline[locale]}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
          <Button asChild variant="outline" className="h-11 bg-card px-5">
            <LocalizedLink to="/contact">{isAr ? "تواصل معنا" : "Contact"}</LocalizedLink>
          </Button>
          <Button
            asChild
            className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary-hover"
          >
            <LocalizedLink to="/shop" search={{}}>
              <span>{t.sections.aboutCta}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </LocalizedLink>
          </Button>
        </div>
      </section>
    </div>
  );
}

export function ContactView() {
  const { locale, storeConfig } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];
  const { business } = storeConfig;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [previewSubmitted, setPreviewSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (!name.trim() || !phone.trim() || !message.trim()) {
      setErrorMsg(
        isAr
          ? "يرجى إدخال الاسم ورقم الجوال ونص الاستفسار."
          : "Please enter your name, phone number, and inquiry message.",
      );
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg(
        isAr
          ? "يرجى إدخال بريد إلكتروني صحيح أو ترك الحقل فارغاً."
          : "Please enter a valid email address or leave it blank.",
      );
      return;
    }
    setPreviewSubmitted(true);
    toast.info(t.contact.sentToast);
    setName("");
    setPhone("");
    setEmail("");
    setSubject("");
    setMessage("");
  };

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[{ label: t.nav.home, to: "/" }, { label: isAr ? "تواصل معنا" : "Contact" }]}
      />

      <header className="space-y-4 border-b border-border pb-8">
        <div className="flex items-center gap-3">
          <BrandLogo size="lg" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              {storeConfig.identity.name[locale]}
            </p>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {business.city[locale]}
            </p>
          </div>
        </div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t.sections.contactTitle}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t.sections.contactSub}
        </p>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Configurable Store Info Cards */}
        <div className="space-y-4 lg:col-span-5">
          {business.showContactDetails ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-foreground">{t.contact.addressLabel}</p>
                  <p className="text-muted-foreground">{business.address[locale]}</p>
                  {business.googleMapsUrl && (
                    <a
                      href={business.googleMapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-primary hover:underline"
                    >
                      <span>{isAr ? "فتح في خرائط جوجل" : "Open in Google Maps"}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-foreground">{t.contact.hoursLabel}</p>
                  <p className="text-muted-foreground">{business.hours[locale]}</p>
                </div>
              </div>

              {business.phone && (
                <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="space-y-1 text-sm">
                    <p className="font-semibold text-foreground">{t.contact.phoneLabel}</p>
                    <a
                      href={`tel:${business.phone.replace(/\s+/g, "")}`}
                      dir="ltr"
                      className="inline-block font-medium text-primary hover:underline"
                    >
                      {business.phone}
                    </a>
                  </div>
                </div>
              )}

              {business.email && (
                <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <div className="min-w-0 space-y-1 text-sm">
                    <p className="font-semibold text-foreground">{t.contact.emailLabel}</p>
                    <a
                      href={`mailto:${business.email}`}
                      dir="ltr"
                      className="inline-block break-all font-medium text-primary hover:underline"
                    >
                      {business.email}
                    </a>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-surface p-6 text-sm text-muted-foreground">
              {isAr
                ? "استخدم نموذج الاستفسار أدناه للتواصل المباشر مع فريق المتجر."
                : "Please use the inquiry form to reach our customer care team directly."}
            </div>
          )}

          <div className="rounded-2xl border border-border bg-surface p-5 text-sm">
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" aria-hidden="true" />
              <span>{isAr ? "واتساب ووسائل التواصل" : "WhatsApp & Social Links"}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {isAr
                ? "تواصل معنا بسرعة للاستفسار عن توفر المنتجات أو التوصيل المحلي."
                : "Message us directly on WhatsApp for quick product availability or local delivery questions."}
            </p>
            {(business.instagramUrl || business.xUrl) && (
              <div className="mt-3 flex flex-wrap gap-3 text-xs font-medium text-primary">
                {business.instagramUrl && (
                  <a
                    href={business.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {isAr ? "إنستغرام (Instagram)" : "Instagram"}
                  </a>
                )}
                {business.xUrl && (
                  <a
                    href={business.xUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    {isAr ? "إكس (X / Twitter)" : "X / Twitter"}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Contact Inquiry Form (Frontend Preview) */}
        <section className="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {t.contact.formTitle}
            </h2>
            <p className="text-xs text-muted-foreground">
              {isAr
                ? "وضع معاينة واجهة فقط — لا يتم إرسال الرسائل إلى خادم فعلي في هذه المرحلة."
                : "Frontend UI preview only — messages are validated locally and not transmitted to a backend server."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-foreground">
                  {t.contact.nameLabel} *
                </label>
                <Input
                  id="contact-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  placeholder={t.contact.namePlaceholder}
                  className="h-11 bg-background"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-phone" className="text-xs font-medium text-foreground">
                  {t.contact.phoneInputLabel} *
                </label>
                <Input
                  id="contact-phone"
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  placeholder={t.contact.phonePlaceholder}
                  className="h-11 bg-background"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-medium text-foreground">
                  {isAr ? "البريد الإلكتروني (اختياري)" : "Email (optional)"}
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  dir="ltr"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg("");
                  }}
                  placeholder="name@example.com"
                  className="h-11 bg-background"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-subject" className="text-xs font-medium text-foreground">
                  {isAr ? "الموضوع" : "Subject"}
                </label>
                <Input
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder={isAr ? "توفر منتج / استشارة" : "Availability / Grooming inquiry"}
                  className="h-11 bg-background"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-medium text-foreground">
                {t.contact.messageLabel} *
              </label>
              <Textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errorMsg) setErrorMsg("");
                }}
                placeholder={t.contact.messagePlaceholder}
                className="bg-background"
              />
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {errorMsg}
              </p>
            )}

            {previewSubmitted && (
              <div
                role="status"
                className="flex items-start gap-2.5 rounded-xl border border-primary/25 bg-card p-3.5 text-xs text-foreground"
              >
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <p>
                  {isAr
                    ? "تم اختبار النموذج بنجاح في وضع المعاينة الأمامية. لم يتم إرسال الرسالة إلى قاعدة بيانات أو بريد فعلي بعد."
                    : "Form validation tested in frontend preview mode. No backend email or ticket was sent yet."}
                </p>
              </div>
            )}

            <Button
              type="submit"
              size="lg"
              className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            >
              {t.contact.sendBtn}
            </Button>
          </form>
        </section>
      </div>
    </div>
  );
}

export function FaqView() {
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
        ? `تتأهل الطلبات التي تبلغ قيمتها ${thresholdFormatted} أو أكثر للتوصيل المحلي المجاني داخل نطاق المتجر، بينما تُحتسب رسوم قدرها ${stdFeeFormatted} للطلبات الأقل وفق سياسة التوصيل المعتمدة.`
        : `Orders meeting ${thresholdFormatted} or more qualify for complimentary local delivery within the store city; orders below that carry a standard ${stdFeeFormatted} delivery fee.`,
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
              ? "تواصل مع فريق المتجر عبر صفحة التواصل أو راجع تفاصيل الشحن والمنتجات مباشرة."
              : "Reach out via the Contact page for product questions, order inquiries, or care guidance."}
          </p>
          <div className="flex flex-col gap-2.5 pt-1">
            <Button
              asChild
              className="h-11 bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              <LocalizedLink to="/contact" className="gap-2">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{isAr ? "صفحة التواصل" : "Contact Store"}</span>
              </LocalizedLink>
            </Button>
            <Button asChild variant="outline" className="h-11 bg-background">
              <LocalizedLink to="/shop" search={{}} className="gap-2">
                <ShoppingBag className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{isAr ? "تصفح المنتجات" : "Browse Shop"}</span>
              </LocalizedLink>
            </Button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export function OrderTrackingView() {
  const { locale, demoOrders, formatPrice } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

  const [lookupInput, setLookupInput] = useState(demoOrders[0]?.id ?? "");
  const [selectedId, setSelectedId] = useState(demoOrders[0]?.id ?? "");

  const matchedOrder = demoOrders.find(
    (order) => order.id.toLowerCase() === selectedId.trim().toLowerCase(),
  );

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    setSelectedId(lookupInput.trim());
  };

  const timelineSteps = [
    {
      label: isAr ? "حفظ الطلب في المعاينة" : "Demo Order Saved",
      detail: isAr ? "تم تسجيل المعاينة محلياً في المتصفح" : "Recorded in browser demo history",
      icon: CheckCircle2,
      done: true,
    },
    {
      label: isAr ? "تجهيز الطلب (مثال)" : "Packing Preview",
      detail: isAr ? "مراجعة المنتجات وتغليف آمن" : "Sample fulfillment preparation step",
      icon: Package,
      done: true,
    },
    {
      label: isAr ? "جدولة التوصيل المحلي" : "Local Dispatch Schedule",
      detail: isAr ? "نموذج توضيحي لحالة التوصيل" : "Illustrative courier handoff stage",
      icon: Truck,
      done: false,
    },
    {
      label: isAr ? "الاستلام" : "Delivered",
      detail: isAr ? "بانتظار الربط بنظام الشحن الفعلي" : "Awaiting live carrier integration",
      icon: Clock,
      done: false,
    },
  ];

  return (
    <div className="container-store py-8 lg:py-14">
      <PageBreadcrumb
        items={[
          { label: t.nav.home, to: "/" },
          { label: isAr ? "تتبع الطلب (معاينة)" : "Order Tracking (Demo)" },
        ]}
      />

      <header className="max-w-3xl space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {isAr ? "تتبع تجريبي — واجهة أمامية" : "Frontend Demo Lookup"}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {isAr ? "تتبع الطلبات (نموذج عرض)" : "Order Tracking Preview"}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {isAr
            ? "أدخل رقم الطلب التجريبي أو اختر أحد الطلبات المحفوظة في متصفحك لمعاينة خطوات حالة الطلب."
            : "Enter a sample order ID or click a locally saved demo order below to preview the order status timeline."}
        </p>
      </header>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-primary/25 bg-surface px-4 py-3 text-xs sm:text-sm">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-foreground">
          {isAr
            ? "هذا التتبع يعرض بيانات تجريبية محفوظة في المتصفح فقط ولا يتصل بشركة شحن حقيقية في المرحلة الحالية."
            : "This tracking view uses browser-local demo orders only — live shipping carrier tracking requires backend integration."}
        </p>
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        <section className="space-y-5 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
          <form onSubmit={handleSearch} className="space-y-3">
            <label htmlFor="track-id" className="text-xs font-medium text-foreground">
              {isAr ? "رقم الطلب التجريبي" : "Demo Order Reference"}
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  id="track-id"
                  dir="ltr"
                  value={lookupInput}
                  onChange={(e) => setLookupInput(e.target.value)}
                  placeholder="NST-2026-1042"
                  className="h-11 bg-background ps-9 pe-9"
                />
                {lookupInput && (
                  <button
                    type="button"
                    onClick={() => {
                      setLookupInput("");
                      setSelectedId("");
                    }}
                    aria-label={isAr ? "مسح البحث" : "Clear search"}
                    className="absolute top-1/2 end-2 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
              <Button
                type="submit"
                className="h-11 bg-primary px-5 text-primary-foreground hover:bg-primary-hover"
              >
                {isAr ? "بحث" : "Track"}
              </Button>
            </div>
          </form>

          <div className="space-y-2 border-t border-border pt-4">
            <p className="text-xs font-medium text-muted-foreground">
              {isAr ? "الطلبات المحفوظة في المتصفح:" : "Available Browser Demo Orders:"}
            </p>
            <div className="space-y-2">
              {demoOrders.map((order) => (
                <button
                  key={order.id}
                  type="button"
                  onClick={() => {
                    setLookupInput(order.id);
                    setSelectedId(order.id);
                  }}
                  className={cn(
                    "flex w-full cursor-pointer items-center justify-between rounded-xl border px-3.5 py-2.5 text-start text-xs transition-colors",
                    matchedOrder?.id === order.id
                      ? "border-primary bg-surface font-medium text-foreground"
                      : "border-border bg-background text-muted-foreground hover:bg-surface/60",
                  )}
                >
                  <span dir="ltr" className="font-mono font-semibold text-foreground">
                    {order.id}
                  </span>
                  <span className="tabular-nums">{formatPrice(order.totalSar)}</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
          {matchedOrder ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-4">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {isAr ? "مرجع الطلب (معاينة)" : "Order Reference (Demo)"}
                  </p>
                  <h2 dir="ltr" className="font-mono text-2xl font-semibold text-foreground">
                    {matchedOrder.id}
                  </h2>
                </div>
                <div className="text-end">
                  <p className="text-xs font-medium text-primary">{matchedOrder.status[locale]}</p>
                  <p className="tabular-nums mt-1 text-sm font-semibold text-foreground">
                    {formatPrice(matchedOrder.totalSar)} · {matchedOrder.itemCount}{" "}
                    {t.account.itemsLabel}
                  </p>
                </div>
              </div>

              <ol className="space-y-4">
                {timelineSteps.map((step) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.label} className="flex items-start gap-3.5">
                      <div
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
                          step.done
                            ? "border-primary bg-primary text-primary-foreground"
                            : "border-border bg-surface text-muted-foreground",
                        )}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="space-y-0.5">
                        <p
                          className={cn(
                            "text-sm font-medium",
                            step.done ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {step.label}
                        </p>
                        <p className="text-xs text-muted-foreground">{step.detail}</p>
                      </div>
                    </li>
                  );
                })}
              </ol>

              <div className="flex flex-wrap gap-3 border-t border-border pt-4">
                <Button asChild variant="outline" size="sm">
                  <LocalizedLink to="/account">{t.cart.viewOrders}</LocalizedLink>
                </Button>
                <Button asChild variant="outline" size="sm">
                  <LocalizedLink to="/shop" search={{}}>
                    {t.cart.continueShopping}
                  </LocalizedLink>
                </Button>
              </div>
            </div>
          ) : (
            <div className="py-12 text-center">
              <p className="font-display text-xl font-semibold text-foreground">
                {isAr ? "لم يتم العثور على طلب بهذا الرقم" : "No demo order matched that reference"}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {isAr
                  ? "جرّب أحد الأرقام المتوفرة في القائمة أو أنشئ طلباً تجريبياً من صفحة السلة."
                  : "Pick one of the sample order IDs on the side or place a demo order from the cart page."}
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
