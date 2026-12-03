import { useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Clock, Info, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { toast } from "sonner";
import { COPY, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { PageBreadcrumb } from "@/components/PageBreadcrumb";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Visit Al Hofuf Store — Bird Lovers (هواة الببغاء)" },
      {
        name: "description",
        content:
          "Visit Bird Lovers on King Abdullah Road in Al Hofuf, view showroom hours, or preview a store inquiry.",
      },
      {
        property: "og:title",
        content: "Contact & Visit Al Hofuf Store — Bird Lovers (هواة الببغاء)",
      },
      {
        property: "og:description",
        content:
          "Reach our Al Hofuf avian boutique for companion bird guidance, cage sizing, and local delivery details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const { locale } = useStore();
  const isAr = locale === "ar";
  const t = COPY[locale];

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

      <header className="space-y-3 border-b border-border pb-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary">
          {STORE_INFO.city[locale]}
        </p>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          {t.sections.contactTitle}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {t.sections.contactSub}
        </p>
      </header>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
        {/* Store Info Cards */}
        <div className="space-y-4 lg:col-span-5">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-foreground">{t.contact.addressLabel}</p>
                <p className="text-muted-foreground">{STORE_INFO.address[locale]}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-foreground">{t.contact.hoursLabel}</p>
                <p className="text-muted-foreground">{STORE_INFO.hours[locale]}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-foreground">{t.contact.phoneLabel}</p>
                <a
                  href={`tel:${STORE_INFO.phone.replace(/\s+/g, "")}`}
                  dir="ltr"
                  className="inline-block font-medium text-primary hover:underline"
                >
                  {STORE_INFO.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="space-y-1 text-sm">
                <p className="font-semibold text-foreground">{t.contact.emailLabel}</p>
                <a
                  href={`mailto:${STORE_INFO.email}`}
                  dir="ltr"
                  className="inline-block font-medium text-primary hover:underline"
                >
                  {STORE_INFO.email}
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5 text-sm">
            <div className="flex items-center gap-2 font-semibold text-foreground">
              <MessageCircle className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{isAr ? "الاستفسار السريع وواتساب" : "Direct Phone & WhatsApp Note"}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
              {isAr
                ? "للاستفسار عن توفر الطيور أو مقاسات الأقفاص في فرع الهفوف، استخدم الرقم المعتمد أعلاه. سيتم تفعيل رابط واتساب الرسمي عند الربط التجاري المباشر."
                : "Call our Al Hofuf showroom number above for availability and cage guidance. Direct WhatsApp Business deep-linking will activate upon live store integration."}
            </p>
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
                  onChange={(e) => setName(e.target.value)}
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
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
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
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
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
                  placeholder={isAr ? "توفر طائر / استشارة قفص" : "Bird availability / Cage sizing"}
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
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="bg-background"
              />
            </div>

            {errorMsg && <p className="text-xs font-medium text-destructive">{errorMsg}</p>}

            {previewSubmitted && (
              <div className="flex items-start gap-2.5 rounded-xl border border-primary/25 bg-card p-3.5 text-xs text-foreground">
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
