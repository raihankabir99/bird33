import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import { STORE_MEDIA } from "@/data/catalog";
import { COPY, DEMO_REVIEWS, STORE_BENEFITS, STORE_INFO } from "@/data/store-copy";
import { useStore } from "@/context/store-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { StoreImage } from "@/components/StoreImage";

const BENEFIT_ICONS = [Truck, ShieldCheck, MessageCircle, RotateCcw];

export function HomeShowcaseSections() {
  const { locale } = useStore();
  const t = COPY[locale];
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const handleInquiry = (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) return;
    toast.success(t.contact.sentToast);
    setContactName("");
    setContactPhone("");
    setContactMessage("");
  };

  return (
    <>
      {/* Store Standards & Benefits */}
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

      {/* About Bird Lovers */}
      <section id="about" className="border-t border-border bg-surface py-16 lg:py-22">
        <div className="container-store grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface-strong lg:col-span-6">
            <StoreImage
              src={STORE_MEDIA.aboutStore}
              alt={t.sections.aboutTitle}
              className="aspect-[11/10] h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center space-y-5 lg:col-span-6 lg:ps-4">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl [text-wrap:balance]">
              {t.sections.aboutTitle}
            </h2>
            <p className="text-base leading-relaxed text-muted-foreground">
              {t.sections.aboutBody1}
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              {t.sections.aboutBody2}
            </p>
            <div className="pt-2">
              <Button
                asChild
                size="lg"
                className="h-12 bg-primary px-7 text-primary-foreground hover:bg-primary-hover"
              >
                <Link to="/shop" search={{}}>
                  {t.sections.aboutCta}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews (Sample Demo Feedback) */}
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
                  <div
                    className="flex items-center gap-0.5 text-accent-gold"
                    aria-label={`${review.rating} / 5`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                    ))}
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

      {/* Visit & Contact */}
      <section id="contact" className="border-t border-border bg-surface py-16 lg:py-20">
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

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">{t.contact.addressLabel}</p>
                  <p className="text-muted-foreground">{STORE_INFO.address[locale]}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">{t.contact.hoursLabel}</p>
                  <p className="text-muted-foreground">{STORE_INFO.hours[locale]}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">{t.contact.phoneLabel}</p>
                  <a
                    href={`tel:${STORE_INFO.phone.replace(/\s+/g, "")}`}
                    dir="ltr"
                    className="inline-block font-medium text-primary underline-offset-4 hover:underline"
                  >
                    {STORE_INFO.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-medium text-foreground">{t.contact.emailLabel}</p>
                  <a
                    href={`mailto:${STORE_INFO.email}`}
                    dir="ltr"
                    className="inline-block text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    {STORE_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleInquiry}
            className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="text-base font-semibold text-foreground">{t.contact.formTitle}</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-medium text-foreground">
                  {t.contact.nameLabel}
                </label>
                <Input
                  id="contact-name"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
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
                onChange={(e) => setContactMessage(e.target.value)}
                placeholder={t.contact.messagePlaceholder}
                className="bg-background"
              />
            </div>
            <Button
              type="submit"
              className="h-11 bg-primary px-6 text-primary-foreground hover:bg-primary-hover"
            >
              {t.contact.sendBtn}
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
