import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, ExternalLink, Info, Mail, MapPin, Phone } from "lucide-react";
import { getStoreMetaTags } from "@/config/store-config";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { toast } from "sonner";
import { COPY } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { BrandLogo } from "@/components/BrandLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: getStoreMetaTags({
      pageTitle: { en: "Contact Store", ar: "التواصل وزيارة المتجر" },
      description: {
        en: "View store hours, phone, WhatsApp, email, map link, and preview the customer contact inquiry form.",
        ar: "اطلع على ساعات العمل والهاتف وواتساب والبريد الإلكتروني وجرّب نموذج التواصل بالواجهة.",
      },
    }),
  }),
  component: ContactPage,
});

function ContactPage() {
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
                    Instagram
                  </a>
                )}
                {business.xUrl && (
                  <a
                    href={business.xUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:underline"
                  >
                    X / Twitter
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
