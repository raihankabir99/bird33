import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { STORE_MEDIA } from "@/data/catalog";
import { COPY, DEMO_REVIEWS, STORE_BENEFITS } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StoreImage } from "@/components/StoreImage";
import { BrandLogo } from "@/components/BrandLogo";

const BENEFIT_ICONS = [Truck, ShieldCheck, Globe, RotateCcw];

export function HomeShowcaseSections() {
  const { locale, storeConfig } = useStore();
  const t = COPY[locale];
  const isAr = locale === "ar";
  const { business, appearance } = storeConfig;
  const { visibleSections } = appearance;

  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState("");
  const [contactPreviewSent, setContactPreviewSent] = useState(false);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterError, setNewsletterError] = useState("");
  const [newsletterPreview, setNewsletterPreview] = useState(false);

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    setContactError("");
    if (!contactName.trim() || !contactMessage.trim()) {
      setContactPreviewSent(false);
      setContactError(
        isAr
          ? "يرجى إدخال الاسم والرسالة قبل المتابعة."
          : "Please enter your name and message before previewing.",
      );
      return;
    }
    setContactPreviewSent(true);
    setContactName("");
    setContactPhone("");
    setContactMessage("");
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    setNewsletterError("");
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterPreview(false);
      setNewsletterError(
        isAr ? "يرجى إدخال بريد إلكتروني صحيح." : "Please enter a valid email address.",
      );
      return;
    }
    setNewsletterPreview(true);
    setNewsletterEmail("");
  };

  return (
    <>
      {/* Why Shop With Us */}
      {visibleSections.benefits && (
        <section className="border-t border-border py-14 lg:py-20">
          <div className="container-store">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {t.sections.benefitsTitle}
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {STORE_BENEFITS.map((benefit, index) => {
                const Icon = BENEFIT_ICONS[index] ?? ShieldCheck;
                return (
                  <div key={benefit.id} className="space-y-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-base font-semibold text-foreground">
                      {benefit.title[locale]}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {benefit.body[locale]}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* About Store Showcase */}
      {visibleSections.about && (
        <section id="about" className="border-t border-border bg-surface py-16 lg:py-20">
          <div className="container-store grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="overflow-hidden rounded-2xl border border-border bg-surface-strong lg:col-span-6">
              <StoreImage
                src={STORE_MEDIA.aboutStore}
                alt={storeConfig.identity.name[locale]}
                className="aspect-[11/10] h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center space-y-5 lg:col-span-6 lg:ps-4">
              <div className="flex items-center gap-3">
                <BrandLogo size="lg" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {storeConfig.identity.name[locale]}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {storeConfig.identity.tagline[locale]}
                  </p>
                </div>
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
                {t.sections.aboutTitle}
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.sections.aboutBody1}
              </p>
              <p className="text-base leading-relaxed text-muted-foreground">
                {t.sections.aboutBody2}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="h-12 bg-primary px-7 text-primary-foreground hover:bg-primary-hover"
                >
                  <Link to="/shop" search={{}}>
                    {t.sections.aboutCta}
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 bg-card px-7">
                  <Link to="/about">{isAr ? "عن المتجر" : "About Store"}</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Customer Reviews (Sample Preview Feedback) */}
      {visibleSections.reviews && (
        <section className="border-t border-border py-16 lg:py-20">
          <div className="container-store">
            <div className="max-w-xl space-y-1.5">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                {t.sections.reviewsTitle}
              </h2>
              <p className="text-sm text-muted-foreground">{t.sections.reviewsSub}</p>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {DEMO_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between gap-5 rounded-xl border border-border bg-card p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 text-accent-gold"
                        aria-label={`${review.rating} / 5`}
                      >
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                        ))}
                      </div>
                      <span className="text-[11px] text-muted-foreground">
                        {isAr ? "نموذج معاينة" : "Sample Preview"}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground">
                      “{review.quote[locale]}”
                    </p>
                  </div>
                  <div className="border-t border-border pt-4 text-xs">
                    <p className="font-semibold text-foreground">{review.author[locale]}</p>
                    <p className="mt-0.5 text-muted-foreground">
                      {review.city[locale]} · {review.product[locale]}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter Preview */}
      {visibleSections.newsletter && (
        <section className="border-t border-border bg-surface py-14 lg:py-16">
          <div className="container-store">
            <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-card p-6 sm:p-10 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-1.5">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  {isAr
                    ? "نشرة العروض ونصائح العناية (معاينة واجهة)"
                    : "Store Updates & Pet Care Notes (Preview)"}
                </h2>
                <p className="text-sm text-muted-foreground">
                  {isAr
                    ? "نموذج واجهة أمامية فقط — لن يتم حفظ البريد الإلكتروني حتى ربط خدمة النشرة في المرحلة القادمة."
                    : "Frontend preview only — email subscriptions are not connected until backend integration exists."}
                </p>
              </div>
              <form onSubmit={handleNewsletter} noValidate className="w-full max-w-md space-y-2">
                <div className="flex flex-col gap-2 sm:flex-row">
                  <label htmlFor="newsletter-email" className="sr-only">
                    {isAr ? "البريد الإلكتروني" : "Email address"}
                  </label>
                  <Input
                    id="newsletter-email"
                    type="email"
                    dir="ltr"
                    required
                    value={newsletterEmail}
                    aria-invalid={Boolean(newsletterError)}
                    onChange={(e) => {
                      setNewsletterEmail(e.target.value);
                      if (newsletterError) setNewsletterError("");
                      if (newsletterPreview) setNewsletterPreview(false);
                    }}
                    placeholder={isAr ? "name@example.com" : "you@example.com"}
                    className="h-11 bg-surface"
                  />
                  <Button
                    type="submit"
                    className="h-11 shrink-0 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
                  >
                    {isAr ? "معاينة الاشتراك" : "Preview Subscribe"}
                  </Button>
                </div>
                {newsletterError && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {newsletterError}
                  </p>
                )}
                {newsletterPreview && (
                  <p role="status" className="text-xs text-primary">
                    {isAr
                      ? "وضع المعاينة: لم يتم إرسال البريد الإلكتروني لعدم وجود خادم متصل حالياً."
                      : "Preview notice: Subscription was not transmitted; backend integration is pending."}
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>
      )}

      {/* Visit & Contact */}
      {visibleSections.contact && (
        <section id="contact" className="border-t border-border py-16 lg:py-20">
          <div className="container-store grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-2">
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                  {t.sections.contactTitle}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {t.sections.contactSub}
                </p>
              </div>

              {business.showContactDetails ? (
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">{t.contact.addressLabel}</p>
                      <p className="text-muted-foreground">{business.address[locale]}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-foreground">{t.contact.hoursLabel}</p>
                      <p className="text-muted-foreground">{business.hours[locale]}</p>
                    </div>
                  </div>
                  {business.phone && (
                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-foreground">{t.contact.phoneLabel}</p>
                        <a
                          href={`tel:${business.phone.replace(/\s+/g, "")}`}
                          dir="ltr"
                          className="inline-block font-medium text-primary underline-offset-4 hover:underline"
                        >
                          {business.phone}
                        </a>
                      </div>
                    </div>
                  )}
                  {business.email && (
                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <div>
                        <p className="font-medium text-foreground">{t.contact.emailLabel}</p>
                        <a
                          href={`mailto:${business.email}`}
                          dir="ltr"
                          className="inline-block text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                        >
                          {business.email}
                        </a>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  {isAr
                    ? "تفاصيل التواصل غير معروضة حالياً."
                    : "Contact information is currently hidden."}
                </p>
              )}
            </div>

            <form
              onSubmit={handleInquiry}
              noValidate
              className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-base font-semibold text-foreground">{t.contact.formTitle}</h3>
                <span className="text-xs text-muted-foreground">
                  {isAr ? "معاينة واجهة أمامية" : "Frontend preview only"}
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-foreground">
                    {t.contact.nameLabel}
                  </label>
                  <Input
                    id="contact-name"
                    required
                    value={contactName}
                    aria-invalid={Boolean(contactError && !contactName.trim())}
                    onChange={(e) => {
                      setContactName(e.target.value);
                      if (contactError) setContactError("");
                      if (contactPreviewSent) setContactPreviewSent(false);
                    }}
                    placeholder={t.contact.namePlaceholder}
                    className="h-11 bg-background"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="text-xs font-medium text-foreground">
                    {t.contact.phoneInputLabel}
                  </label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    dir="ltr"
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder={t.contact.phonePlaceholder}
                    className="h-11 bg-background"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-medium text-foreground">
                  {t.contact.messageLabel}
                </label>
                <Textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={contactMessage}
                  aria-invalid={Boolean(contactError && !contactMessage.trim())}
                  onChange={(e) => {
                    setContactMessage(e.target.value);
                    if (contactError) setContactError("");
                    if (contactPreviewSent) setContactPreviewSent(false);
                  }}
                  placeholder={t.contact.messagePlaceholder}
                  className="bg-background"
                />
              </div>
              <Button
                type="submit"
                className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
              >
                {isAr ? "معاينة الاستفسار" : "Preview Inquiry"}
              </Button>
              {contactError && (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {contactError}
                </p>
              )}
              {contactPreviewSent && (
                <p role="status" className="text-xs text-primary">
                  {isAr
                    ? "معاينة فقط: لم يتم إرسال الرسالة لخادم فعلي."
                    : "Preview only: message was not transmitted to a server."}
                </p>
              )}
            </form>
          </div>
        </section>
      )}
    </>
  );
}
