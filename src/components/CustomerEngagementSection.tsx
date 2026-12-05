import { useState, type ChangeEvent, type FormEvent } from "react";
import { Camera, MessageSquare, Star, ThumbsUp } from "lucide-react";
import { useStore } from "@/context/store-context";
import { DEMO_REVIEWS } from "@/data/store-copy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { StoreImage } from "@/components/StoreImage";

interface CustomerEngagementSectionProps {
  itemTitle: string;
  rating: number;
  reviewCount: number;
  sampleImages: string[];
}

export function CustomerEngagementSection({
  itemTitle,
  rating,
  reviewCount,
  sampleImages,
}: CustomerEngagementSectionProps) {
  const { locale, storeConfig, formatPrice } = useStore();
  const isAr = locale === "ar";
  const rawCity = storeConfig.business.city[locale];
  const cityLabel = rawCity.replace(/\s*\((?:Demo|نموذج)\)\s*/gi, "").trim() || rawCity;
  const freeThreshold = storeConfig.localization.freeShippingThreshold;
  const totalSampleReviews = DEMO_REVIEWS.length;
  const starBreakdown = [5, 4, 3, 2, 1].map((stars) => {
    const count = DEMO_REVIEWS.filter((r) => r.rating === stars).length;
    const pct = totalSampleReviews > 0 ? Math.round((count / totalSampleReviews) * 100) : 0;
    return { stars, count, pct };
  });
  const [helpfulVotes, setHelpfulVotes] = useState<Record<string, number>>({});
  const [sortReviews, setSortReviews] = useState<"recent" | "rating">("recent");
  const [ratingFilter, setRatingFilter] = useState<number | null>(null);

  const [reviewFormOpen, setReviewFormOpen] = useState(false);
  const [draftRating, setDraftRating] = useState(5);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftBody, setDraftBody] = useState("");
  const [reviewFormError, setReviewFormError] = useState("");
  const [reviewPreviewNotice, setReviewPreviewNotice] = useState(false);

  const [questionFormOpen, setQuestionFormOpen] = useState(false);
  const [questionDraft, setQuestionDraft] = useState("");
  const [questionFormError, setQuestionFormError] = useState("");
  const [questionPreviewNotice, setQuestionPreviewNotice] = useState(false);

  const [photoDialogOpen, setPhotoDialogOpen] = useState(false);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);
  const [photoCaption, setPhotoCaption] = useState("");
  const [photoError, setPhotoError] = useState("");
  const [photoNotice, setPhotoNotice] = useState(false);

  const sampleQuestions = [
    {
      id: "qa-1",
      question: isAr
        ? `هل يتوفر إرشاد حول التغذية والأقفاص المناسبة عند الاستلام من ${cityLabel}؟`
        : `Is feeding and cage sizing guidance included when picking up in ${cityLabel}?`,
      answer: isAr
        ? `معاينة تجريبية: نعم، يقدم فريق ${cityLabel} إرشاداً أساسياً باللغتين العربية والإنجليزية حول التغذية والمجثم المناسب.`
        : `Preview response: Yes, our ${cityLabel} team shares bilingual guidance on daily nutrition and suitable cage setup.`,
      date: "2026-11-10",
    },
    {
      id: "qa-2",
      question: isAr
        ? `ما خيارات التوصيل المحلي داخل ${cityLabel}؟`
        : `What are the local delivery options within ${cityLabel}?`,
      answer: isAr
        ? freeThreshold > 0
          ? `معاينة تجريبية: تتوفر خدمة التوصيل المحلي داخل ${cityLabel}، ومجاناً للطلبات فوق ${formatPrice(freeThreshold)}.`
          : `معاينة تجريبية: تتوفر خدمة التوصيل المحلي داخل ${cityLabel} وفق إعدادات المتجر الحالية.`
        : freeThreshold > 0
          ? `Preview response: Local delivery is available within ${cityLabel}, free over ${formatPrice(freeThreshold)}.`
          : `Preview response: Local delivery is available within ${cityLabel} per current store settings.`,
      date: "2026-11-02",
    },
  ];

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    setReviewFormError("");
    if (!draftTitle.trim() && !draftBody.trim()) {
      setReviewPreviewNotice(false);
      setReviewFormError(
        isAr
          ? "يرجى كتابة عنوان أو نص للتقييم قبل المعاينة."
          : "Please enter a review headline or note before previewing.",
      );
      return;
    }
    setReviewPreviewNotice(true);
    setDraftTitle("");
    setDraftBody("");
  };

  const handleQuestionSubmit = (e: FormEvent) => {
    e.preventDefault();
    setQuestionFormError("");
    if (!questionDraft.trim()) {
      setQuestionPreviewNotice(false);
      setQuestionFormError(
        isAr ? "يرجى كتابة سؤالك أولاً." : "Please type your question before previewing.",
      );
      return;
    }
    setQuestionPreviewNotice(true);
    setQuestionDraft("");
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setPhotoError("");
    setPhotoNotice(false);
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setPhotoError(isAr ? "يرجى اختيار ملف صورة صالح فقط." : "Please select a valid image file.");
      return;
    }
    if (file.size > 1.5 * 1024 * 1024) {
      setPhotoError(
        isAr
          ? "الحد الأقصى لحجم الصورة في المعاينة هو ١٫٥ ميجابايت."
          : "Image file size must be 1.5 MB or less for browser preview.",
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoPreviewUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoSubmit = (e: FormEvent) => {
    e.preventDefault();
    setPhotoError("");
    if (!photoPreviewUrl && !photoCaption.trim()) {
      setPhotoNotice(false);
      setPhotoError(
        isAr
          ? "يرجى اختيار صورة أو كتابة وصف مختصر للمعاينة."
          : "Please choose an image or enter a short caption to preview.",
      );
      return;
    }
    setPhotoNotice(true);
  };

  const visibleReviews = DEMO_REVIEWS.filter((r) =>
    ratingFilter ? r.rating === ratingFilter : true,
  );
  if (sortReviews === "rating") {
    visibleReviews.sort((a, b) => b.rating - a.rating);
  }

  return (
    <section className="mt-16 space-y-12 border-t border-border pt-14">
      {/* 1. Customer Reviews Preview */}
      <div className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {isAr ? "تقييمات العملاء (معاينة تجريبية)" : "Customer Reviews (Demo Preview)"}
            </h2>
            <p className="text-xs text-muted-foreground sm:text-sm">
              {isAr
                ? "عرض واجهة التقييمات — التقييمات الموثقة تتطلب ربط نظام التحقق من الطلبات مستقبلاً."
                : "Frontend preview mode — verified purchase badges and persistent review submissions require backend integration."}
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            onClick={() => setReviewFormOpen((prev) => !prev)}
            className="h-10 bg-card"
          >
            {isAr ? "كتابة تقييم (معاينة)" : "Write Review (Preview)"}
          </Button>
        </div>

        <div className="grid gap-6 rounded-2xl border border-border bg-surface p-6 md:grid-cols-12">
          <div className="space-y-2 md:col-span-4">
            <p className="tabular-nums font-display text-4xl font-semibold text-foreground">
              {rating.toFixed(1)}
            </p>
            <div className="flex items-center gap-1 text-accent-gold" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="tabular-nums text-xs text-muted-foreground">
              {isAr
                ? `بناءً على ${reviewCount} تقييم تجريبي لـ ${itemTitle} · أدناه ${totalSampleReviews} نماذج للعرض`
                : `Based on ${reviewCount} sample ratings for ${itemTitle} · ${totalSampleReviews} sample reviews shown below`}
            </p>
          </div>

          <div className="space-y-2 md:col-span-8">
            {starBreakdown.map(({ stars, count, pct }) => {
              const active = ratingFilter === stars;
              const hasMatches = count > 0;
              return (
                <button
                  key={stars}
                  type="button"
                  disabled={!hasMatches}
                  aria-pressed={active}
                  onClick={() => hasMatches && setRatingFilter(active ? null : stars)}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-md px-2 py-1.5 text-xs transition-colors",
                    hasMatches ? "cursor-pointer" : "cursor-default opacity-55",
                    active
                      ? "bg-background font-semibold text-primary"
                      : hasMatches
                        ? "hover:bg-background/70"
                        : "",
                  )}
                >
                  <span className="tabular-nums w-12 text-start">
                    {stars} {isAr ? "نجوم" : "stars"}
                  </span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-border">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="tabular-nums w-10 text-end text-muted-foreground">{pct}%</span>
                </button>
              );
            })}
          </div>
        </div>

        {reviewFormOpen && (
          <form
            onSubmit={handleReviewSubmit}
            className="space-y-4 rounded-2xl border border-border bg-card p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-foreground">
                {isAr ? "نموذج تقييم تجريبي" : "Preview Review Form"}
              </h3>
              <span className="text-xs text-muted-foreground">
                {isAr ? "لا يتم الحفظ في قاعدة بيانات" : "Not saved to database yet"}
              </span>
            </div>
            <div
              className="flex items-center gap-1"
              role="group"
              aria-label={isAr ? "التقييم بالنجوم" : "Star rating"}
            >
              {[1, 2, 3, 4, 5].map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setDraftRating(value)}
                  aria-label={`${value} / 5`}
                  aria-pressed={draftRating === value}
                  className="cursor-pointer rounded-md p-1.5 hover:bg-surface"
                >
                  <Star
                    className={cn(
                      "h-5 w-5",
                      value <= draftRating
                        ? "fill-accent-gold text-accent-gold"
                        : "text-muted-foreground",
                    )}
                    aria-hidden="true"
                  />
                </button>
              ))}
            </div>
            <Input
              value={draftTitle}
              aria-label={isAr ? "عنوان مختصر للتجربة" : "Short review headline"}
              onChange={(e) => {
                setDraftTitle(e.target.value);
                if (reviewFormError) setReviewFormError("");
              }}
              placeholder={isAr ? "عنوان مختصر للتجربة" : "Short review headline"}
              className="h-11 bg-background"
            />
            <Textarea
              rows={3}
              value={draftBody}
              aria-label={isAr ? "ملاحظات التقييم" : "Review notes"}
              onChange={(e) => {
                setDraftBody(e.target.value);
                if (reviewFormError) setReviewFormError("");
              }}
              placeholder={isAr ? "شارك ملاحظاتك حول الجودة..." : "Share notes on quality..."}
              className="bg-background"
            />
            <div className="flex flex-wrap items-center gap-3">
              <Button
                type="submit"
                className="h-10 bg-primary text-primary-foreground hover:bg-primary-hover"
              >
                {isAr ? "معاينة الإرسال" : "Preview Submit"}
              </Button>
              {reviewFormError && (
                <p role="alert" className="text-xs font-medium text-destructive">
                  {reviewFormError}
                </p>
              )}
              {reviewPreviewNotice && (
                <p role="status" className="text-xs text-primary">
                  {isAr
                    ? "وضع المعاينة: سيتم ربط إرسال التقييمات والتحقق من الشراء في المرحلة القادمة."
                    : "Preview mode: real review publishing will be enabled after backend integration."}
                </p>
              )}
            </div>
          </form>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-muted-foreground">{isAr ? "ترتيب:" : "Sort:"}</span>
            <button
              type="button"
              aria-pressed={sortReviews === "recent"}
              onClick={() => setSortReviews("recent")}
              className={cn(
                "cursor-pointer rounded-md px-2.5 py-1.5",
                sortReviews === "recent"
                  ? "bg-secondary font-medium text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isAr ? "الأحدث" : "Recent"}
            </button>
            <button
              type="button"
              aria-pressed={sortReviews === "rating"}
              onClick={() => setSortReviews("rating")}
              className={cn(
                "cursor-pointer rounded-md px-2.5 py-1.5",
                sortReviews === "rating"
                  ? "bg-secondary font-medium text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {isAr ? "الأعلى تقييماً" : "Highest Rated"}
            </button>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            {ratingFilter !== null && (
              <button
                type="button"
                onClick={() => setRatingFilter(null)}
                className="cursor-pointer font-medium text-primary underline-offset-4 hover:underline"
              >
                {isAr
                  ? `عرض تقييمات ${ratingFilter} نجوم · إظهار الكل`
                  : `Showing ${ratingFilter}-star ratings · Show all`}
              </button>
            )}
          </div>
        </div>

        {visibleReviews.length === 0 ? (
          <div className="rounded-xl border border-border bg-surface py-10 text-center">
            <p className="text-sm font-semibold text-foreground">
              {isAr
                ? `لا توجد تقييمات تجريبية بتصنيف ${ratingFilter} نجوم حالياً.`
                : `No sample ${ratingFilter}-star reviews match this filter.`}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setRatingFilter(null)}
              className="mt-3 bg-card"
            >
              {isAr ? "عرض كل التقييمات" : "Show all ratings"}
            </Button>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {visibleReviews.map((review) => {
              const votes = helpfulVotes[review.id] ?? 0;
              return (
                <article
                  key={review.id}
                  className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-0.5 text-accent-gold">
                        {Array.from({ length: review.rating }).map((_, idx) => (
                          <Star key={idx} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                        ))}
                      </span>
                      <span>{isAr ? "عرض تجريبي" : "Sample preview"}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground">
                      “{review.quote[locale]}”
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3 text-xs">
                    <div>
                      <p className="font-semibold text-foreground">{review.author[locale]}</p>
                      <p className="text-muted-foreground">{review.city[locale]}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setHelpfulVotes((prev) => ({ ...prev, [review.id]: votes + 1 }))
                      }
                      className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-md border border-border px-2.5 text-muted-foreground hover:text-foreground"
                    >
                      <ThumbsUp className="h-3 w-3" aria-hidden="true" />
                      <span className="tabular-nums">{votes}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Customer Q&A & Photo Sharing Row */}
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Q&A */}
        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3 className="text-base font-semibold text-foreground">
                {isAr ? "الأسئلة والأجوبة (معاينة)" : "Customer Q&A (Preview)"}
              </h3>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setQuestionFormOpen((prev) => !prev)}
            >
              {isAr ? "اطرح سؤالاً" : "Ask a Question"}
            </Button>
          </div>

          {questionFormOpen && (
            <form onSubmit={handleQuestionSubmit} className="space-y-3 rounded-xl bg-surface p-4">
              <Textarea
                rows={2}
                value={questionDraft}
                aria-label={isAr ? "نص السؤال" : "Question text"}
                onChange={(e) => {
                  setQuestionDraft(e.target.value);
                  if (questionFormError) setQuestionFormError("");
                }}
                placeholder={
                  isAr
                    ? "اكتب سؤالك حول المنتج أو العناية..."
                    : "Ask about sizing, diet, or care..."
                }
                className="bg-background"
              />
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  type="submit"
                  size="sm"
                  className="bg-primary text-primary-foreground hover:bg-primary-hover"
                >
                  {isAr ? "معاينة السؤال" : "Preview Question"}
                </Button>
                {questionFormError && (
                  <p role="alert" className="text-xs font-medium text-destructive">
                    {questionFormError}
                  </p>
                )}
                {questionPreviewNotice && (
                  <p role="status" className="text-xs text-primary">
                    {isAr
                      ? "وضع المعاينة: لن يتم إرسال السؤال فعلياً حتى ربط الخادم."
                      : "Preview only: questions are not submitted until backend integration."}
                  </p>
                )}
              </div>
            </form>
          )}

          <div className="divide-y divide-border">
            {sampleQuestions.map((qa) => (
              <div key={qa.id} className="space-y-2 py-4 first:pt-1 last:pb-1">
                <p className="text-sm font-semibold text-foreground">{qa.question}</p>
                <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                  {qa.answer}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Customer Photo Gallery Preview */}
        <div className="space-y-4 rounded-2xl border border-border bg-card p-6 lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-primary" aria-hidden="true" />
              <h3 className="text-base font-semibold text-foreground">
                {isAr ? "صور المربين (معاينة)" : "Keeper Photos (Preview)"}
              </h3>
            </div>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setPhotoDialogOpen(true)}
            >
              {isAr ? "مشاركة صورة" : "Upload Preview"}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground">
            {isAr
              ? "معاينة معرض الصور — الرفع الدائم والمراجعة يتطلبان خدمة التخزين السحابي لاحقاً."
              : "Photo gallery preview — permanent image upload and moderation require cloud storage integration."}
          </p>
          <div className="grid grid-cols-3 gap-2.5">
            {sampleImages.slice(0, 3).map((src, idx) => (
              <div
                key={idx}
                className="aspect-square overflow-hidden rounded-lg border border-border bg-surface"
              >
                <StoreImage
                  src={src}
                  alt={`${itemTitle} ${idx + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Upload Photo Preview Dialog */}
      <Dialog open={photoDialogOpen} onOpenChange={setPhotoDialogOpen}>
        <DialogContent className="max-w-md border-border bg-background">
          <DialogHeader>
            <DialogTitle>
              {isAr ? "مشاركة صورة (معاينة واجهة)" : "Upload Photo (Frontend Preview)"}
            </DialogTitle>
            <DialogDescription>
              {isAr
                ? "تُعرض الصورة محلياً للمعاينة فقط ولن تُرفع أو تُنشر بشكل دائم في هذه المرحلة."
                : "Images are previewed locally in your browser only and are not permanently uploaded in this phase."}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handlePhotoSubmit} className="space-y-4">
            <Input
              type="file"
              accept="image/*"
              aria-label={isAr ? "اختيار صورة للمعاينة" : "Select image file"}
              onChange={handleFileChange}
              className="bg-surface"
            />
            {photoPreviewUrl && (
              <div className="overflow-hidden rounded-xl border border-border bg-surface">
                <img
                  src={photoPreviewUrl}
                  alt={isAr ? "معاينة الصورة" : "Selected preview"}
                  className="max-h-56 w-full object-contain"
                />
              </div>
            )}
            <Input
              value={photoCaption}
              aria-label={isAr ? "وصف مختصر للصورة" : "Short photo caption"}
              onChange={(e) => {
                setPhotoCaption(e.target.value);
                if (photoError) setPhotoError("");
              }}
              placeholder={isAr ? "وصف مختصر للصورة" : "Short photo caption"}
            />
            {photoError && (
              <p role="alert" className="text-xs font-medium text-destructive">
                {photoError}
              </p>
            )}
            <Button
              type="submit"
              className="h-10 w-full bg-primary text-primary-foreground hover:bg-primary-hover"
            >
              {isAr ? "معاينة حالة الرفع" : "Preview Upload Status"}
            </Button>
            {photoNotice && (
              <p role="status" className="text-xs text-muted-foreground">
                {isAr
                  ? "الحالة: بانتظار ربط خدمة التخزين والمراجعة في المرحلة الخلفية."
                  : "Status: Pending storage & moderation backend integration."}
              </p>
            )}
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
