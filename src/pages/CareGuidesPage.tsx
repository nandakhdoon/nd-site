import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Maximize2,
  Phone,
  Printer,
  X,
} from "lucide-react";
import { ToothMark } from "../components/ToothMark";
import { PageHeader } from "../components/PageHeader";
import { BookingBand } from "../components/BookingBand";
import { Footer } from "../components/Footer";
import { SocialModal } from "../components/SocialModal";
import { CareIllustration } from "../components/CareIllustration";
import { careGuides, type CareGuide } from "../data/careGuides";
import { updatePageMeta } from "../utils/seo";
import { withBase } from "../utils/routes";
import { useModalA11y } from "../utils/useModalA11y";

export const CARE_PAGE_TITLE = "مراقبت‌های درمانی | اینفوگرافیک راهنمای بیمار | دندانپزشکی نن‌دخدون";
export const CARE_PAGE_DESCRIPTION =
  "راهنمای تصویری و اینفوگرافیک مراقبت‌های پس از جراحی دهان، درمان ریشه، کشیدن دندان کودکان، وارنیش فلوراید، روکش دندان شیری و پرکردگی آمالگام در کلینیک نن‌دخدون.";

type GuideFilter = "all" | CareGuide["id"];

function readFilterFromHash(): GuideFilter {
  const hash = window.location.hash.replace(/^#/, "").trim();
  if (!hash) return "all";
  const matched = careGuides.find((guide) => guide.id === hash);
  return matched ? matched.id : "all";
}

interface CareGuidesPageProps {
  onNavigate: (path: string) => void;
}

function InfographicCard({
  guide,
  index,
  onOpen,
}: {
  guide: CareGuide;
  index: number;
  onOpen: (guide: CareGuide) => void;
}) {
  return (
    <motion.article
      id={guide.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25) }}
      className="flex flex-col overflow-hidden rounded-[2rem] border border-[#173f3a]/12 bg-white shadow-sm shadow-[#173f3a]/5"
    >
      {/* Infographic Header */}
      <div className="flex flex-col gap-5 border-b border-[#173f3a]/10 bg-[#f6f1e8]/75 p-6 md:flex-row md:items-center md:justify-between md:p-8">
        <div className="flex items-start gap-5">
          <CareIllustration id={guide.id} className="h-20 w-20 shrink-0 sm:h-24 sm:w-24" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#5f6f6a]">
              <span className="font-bold text-[#9e4f33] tabular-nums">{guide.number}</span>
              <span aria-hidden="true">·</span>
              <span>{guide.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">دوره مراقبت: {guide.recoveryWindow}</span>
            </div>
            <h2 className="mt-2 text-2xl font-black leading-[1.4] text-[#173f3a] md:text-[1.7rem]">
              {guide.title}
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-7 text-[#5f6f6a]">{guide.subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpen(guide)}
          className="inline-flex w-fit shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#173f3a]/20 bg-white px-4 py-2.5 text-sm font-bold text-[#173f3a] transition hover:border-[#173f3a] hover:bg-[#173f3a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
        >
          <Maximize2 size={15} aria-hidden="true" />
          نمای کامل و چاپ
        </button>
      </div>

      {/* Key Metrics Strip */}
      <div className="grid divide-y divide-[#173f3a]/10 border-b border-[#173f3a]/10 bg-white sm:grid-cols-3 sm:divide-x sm:divide-x-reverse sm:divide-y-0">
        {guide.keyFacts.map((fact) => (
          <div key={fact.label} className="px-6 py-4 text-center md:px-7">
            <span className="block text-xs font-medium text-[#5f6f6a]">{fact.label}</span>
            <span className="mt-1 block text-base font-extrabold text-[#173f3a] tabular-nums">
              {fact.value}
            </span>
          </div>
        ))}
      </div>

      {/* Visual Timeline */}
      <div className="p-6 md:p-8">
        <h3 className="text-sm font-extrabold text-[#173f3a]">زمان‌بندی مراقبت گام‌به‌گام</h3>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {guide.timeline.map((step, stepIndex) => (
            <div key={step.phase} className="flex flex-col">
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#173f3a] text-xs font-extrabold text-[#edaa7f] tabular-nums">
                  {stepIndex + 1}
                </span>
                <div className="min-w-0">
                  <span className="block text-xs font-bold text-[#9e4f33] tabular-nums">
                    {step.phase}
                  </span>
                  <span className="block text-sm font-extrabold text-[#173f3a]">{step.label}</span>
                </div>
                {stepIndex < guide.timeline.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="mr-1 hidden h-px flex-1 bg-[#173f3a]/15 md:block"
                  />
                )}
              </div>
              <p className="mt-3 text-sm leading-7 text-[#5f6f6a]">{step.detail}</p>
            </div>
          ))}
        </div>

        {/* Do / Don't Comparison */}
        <div className="mt-8 grid gap-6 border-t border-[#173f3a]/10 pt-7 md:grid-cols-2">
          <div className="rounded-2xl bg-[#edf4f0] p-5 md:p-6">
            <div className="flex items-center gap-2.5 text-[#173f3a]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#173f3a] text-white">
                <Check size={15} strokeWidth={2.5} aria-hidden="true" />
              </span>
              <h3 className="text-base font-extrabold">بایدها (توصیه‌شده)</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-7 text-[#2d4f49]">
              {guide.dos.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check size={16} className="mt-1.5 shrink-0 text-[#173f3a]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-[#fbf1eb] p-5 md:p-6">
            <div className="flex items-center gap-2.5 text-[#8a3f26]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#9e4f33] text-white">
                <X size={15} strokeWidth={2.5} aria-hidden="true" />
              </span>
              <h3 className="text-base font-extrabold">نبایدها (پرهیز شود)</h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-7 text-[#6d3e2d]">
              {guide.donts.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <X size={16} className="mt-1.5 shrink-0 text-[#9e4f33]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Warning Notice */}
        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#c56f50]/30 bg-[#faf8f2] px-5 py-4 text-sm leading-7 text-[#4e625d]">
          <AlertCircle size={18} className="mt-1 shrink-0 text-[#9e4f33]" aria-hidden="true" />
          <div>
            <span className="font-extrabold text-[#173f3a]">نکته مهم: </span>
            <span>{guide.warningNote}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

function InfographicModal({ guide, onClose }: { guide: CareGuide; onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalA11y({ containerRef: dialogRef, onClose });

  const phoneHref = guide.appointmentType === "children" ? "tel:+989901303881" : "tel:+989013770151";
  const phoneLabel = guide.appointmentType === "children" ? "۰۹۹۰ ۱۳۰ ۳۸۸۱" : "۰۹۰۱ ۳۷۷ ۰۱۵۱";
  const phoneTitle = guide.appointmentType === "children" ? "بخش کودکان" : "بخش بزرگسالان";

  return (
    <motion.div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="care-modal-title"
      className="fixed inset-0 z-[100] overflow-y-auto bg-[#082d29]/80 p-4 backdrop-blur-sm sm:p-6 print:static print:bg-white print:p-0"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="mx-auto my-4 w-full max-w-4xl">
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          className="relative overflow-hidden rounded-[2rem] bg-[#faf8f2] text-[#173f3a] shadow-2xl focus:outline-none print:rounded-none print:shadow-none"
          initial={{ y: 24, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 18, opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Poster Top */}
          <div className="bg-[#173f3a] px-6 py-7 text-white md:px-10 md:py-9">
            <div className="flex items-start justify-between gap-4 print:hidden">
              <div className="flex items-center gap-3">
                <ToothMark />
                <span className="text-sm font-bold text-white/85">کلینیک دندانپزشکی نن‌دخدون</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#edaa7f] px-4 py-2 text-xs font-bold text-[#173f3a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                >
                  <Printer size={15} aria-hidden="true" />
                  چاپ یا ذخیره
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                  aria-label="بستن"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
              <CareIllustration id={guide.id} className="h-24 w-24 shrink-0" />
              <div>
                <p className="text-xs font-semibold text-[#edaa7f] tabular-nums">
                  {guide.number} · {guide.categoryLabel} · دوره مراقبت: {guide.recoveryWindow}
                </p>
                <h2 id="care-modal-title" className="mt-2 text-2xl font-black leading-[1.35] md:text-4xl">
                  {guide.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
                  {guide.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Poster Body */}
          <div className="p-6 md:p-10">
            <div className="grid gap-3 border-b border-[#173f3a]/12 pb-7 sm:grid-cols-3">
              {guide.keyFacts.map((fact) => (
                <div key={fact.label} className="rounded-2xl bg-white p-4 text-center">
                  <span className="block text-xs font-medium text-[#5f6f6a]">{fact.label}</span>
                  <span className="mt-1 block text-lg font-black text-[#173f3a] tabular-nums">
                    {fact.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-black">زمان‌بندی مراقبت گام‌به‌گام</h3>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {guide.timeline.map((step, i) => (
                  <div key={step.phase} className="rounded-2xl border border-[#173f3a]/10 bg-white p-5">
                    <div className="flex items-center gap-2.5 text-xs font-bold text-[#9e4f33] tabular-nums">
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-[#173f3a] text-[#edaa7f]">
                        {i + 1}
                      </span>
                      <span>{step.phase}</span>
                    </div>
                    <h4 className="mt-3 text-base font-extrabold">{step.label}</h4>
                    <p className="mt-2 text-sm leading-7 text-[#5f6f6a]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-[#edf4f0] p-6">
                <h3 className="flex items-center gap-2 text-base font-extrabold text-[#173f3a]">
                  <Check size={18} aria-hidden="true" />
                  بایدها (توصیه‌شده)
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#2d4f49]">
                  {guide.dos.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check size={15} className="mt-1.5 shrink-0 text-[#173f3a]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-[#fbf1eb] p-6">
                <h3 className="flex items-center gap-2 text-base font-extrabold text-[#8a3f26]">
                  <X size={18} aria-hidden="true" />
                  نبایدها (پرهیز شود)
                </h3>
                <ul className="mt-4 space-y-3 text-sm leading-7 text-[#6d3e2d]">
                  {guide.donts.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <X size={15} className="mt-1.5 shrink-0 text-[#9e4f33]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 rounded-2xl border border-[#c56f50]/30 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3 text-sm leading-7 text-[#4e625d]">
                <AlertCircle size={20} className="mt-1 shrink-0 text-[#9e4f33]" aria-hidden="true" />
                <p>
                  <strong className="text-[#173f3a]">نکته مهم: </strong>
                  {guide.warningNote}
                </p>
              </div>
              <a
                href={phoneHref}
                className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#173f3a] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#9e4f33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
              >
                <Phone size={15} aria-hidden="true" />
                <span>{phoneTitle}: </span>
                <span dir="ltr" className="tabular-nums">{phoneLabel}</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export function CareGuidesPage({ onNavigate }: CareGuidesPageProps) {
  const [selectedGuideId, setSelectedGuideId] = useState<GuideFilter>(() => readFilterFromHash());
  const [activeGuide, setActiveGuide] = useState<CareGuide | null>(null);
  const [socialOpen, setSocialOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    updatePageMeta(CARE_PAGE_TITLE, CARE_PAGE_DESCRIPTION);
  }, []);

  useEffect(() => {
    const syncFromHash = () => setSelectedGuideId(readFilterFromHash());
    window.addEventListener("hashchange", syncFromHash);
    window.addEventListener("popstate", syncFromHash);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      window.removeEventListener("popstate", syncFromHash);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const selectFilter = (filter: GuideFilter) => {
    setSelectedGuideId(filter);
    const nextUrl = filter === "all" ? withBase("/care") : `${withBase("/care")}#${filter}`;
    window.history.replaceState({}, "", nextUrl);
  };

  const selectedIndex =
    selectedGuideId === "all"
      ? -1
      : careGuides.findIndex((guide) => guide.id === selectedGuideId);
  const prevGuide = selectedIndex > 0 ? careGuides[selectedIndex - 1] : null;
  const nextGuide =
    selectedIndex >= 0 && selectedIndex < careGuides.length - 1
      ? careGuides[selectedIndex + 1]
      : null;

  const visibleGuides =
    selectedGuideId === "all"
      ? careGuides
      : careGuides.filter((guide) => guide.id === selectedGuideId);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const scrollToAppointments = () => {
    document.getElementById("care-appointments")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-screen overflow-x-clip bg-[#faf8f2] text-[#173f3a] print:overflow-visible">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#edaa7f] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#173f3a] focus:shadow-xl"
      >
        پرش به محتوای اصلی
      </a>

      <PageHeader
        onNavigate={onNavigate}
        onBook={scrollToAppointments}
        currentPage="care"
        backPath="/"
        backLabel="صفحه اصلی"
        showCareLink={false}
        className="print:hidden"
      />

      <main id="main-content">
        {/* Hero / Intro */}
        <section className="border-b border-[#173f3a]/10 bg-[#173f3a] pb-16 pt-6 text-white md:pb-24 md:pt-10 print:hidden">
          <div className="mx-auto max-w-[1300px] px-5 md:px-10">
            <nav aria-label="مسیر صفحه" className="mb-8 flex items-center gap-2 text-sm text-white/75">
              <a
                href={withBase("/")}
                onClick={(e) => handleLinkClick(e, "/")}
                className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
              >
                خانه
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="font-semibold text-[#edaa7f]">
                مراقبت‌ها
              </span>
            </nav>

            <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
              <div>
                <p className="eyebrow !text-[#edaa7f]">راهنمای تصویری مراجعین</p>
                <h1 className="mt-4 max-w-3xl text-balance text-4xl font-black leading-[1.3] md:text-6xl">
                  اینفوگرافیک مراقبت‌های درمانی
                </h1>
                <p className="mt-6 max-w-2xl text-base leading-9 text-white/80 md:text-lg">
                  تمامی توصیه‌های پس از درمان را به‌صورت خلاصه، گام‌به‌گام و قابل چاپ در یک جا ببینید تا دوره بهبودی آرام و مطمئنی داشته باشید.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6 lg:border-r lg:border-t-0 lg:pr-8 lg:pt-0">
                <div>
                  <span className="block text-3xl font-black text-[#edaa7f] tabular-nums">
                    {careGuides.length.toLocaleString("fa-IR")}
                  </span>
                  <span className="mt-1 block text-xs text-white/80">اینفوگرافیک تخصصی</span>
                </div>
                <div>
                  <span className="block text-3xl font-black text-[#edaa7f] tabular-nums">۳</span>
                  <span className="mt-1 block text-xs text-white/80">فاز زمانی در هر کارت</span>
                </div>
                <div>
                  <span className="block text-3xl font-black text-[#edaa7f]">چاپ</span>
                  <span className="mt-1 block text-xs text-white/80">و ذخیره نسخه دیجیتال</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filter Bar & Infographics List */}
        <section className="mx-auto max-w-[1300px] px-5 py-12 md:px-10 md:py-20 print:hidden">
          <div className="relative mb-10 border-b border-[#173f3a]/12 pb-5">
            <div
              className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
              role="group"
              aria-label="فیلتر راهنماهای مراقبت"
            >
              <button
                type="button"
                aria-pressed={selectedGuideId === "all"}
                onClick={() => selectFilter("all")}
                className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33] ${
                  selectedGuideId === "all"
                    ? "bg-[#173f3a] text-white"
                    : "border border-[#173f3a]/15 bg-white text-[#4e625d] hover:border-[#173f3a]/40 hover:text-[#173f3a]"
                }`}
              >
                همه راهنماها
              </button>
              {careGuides.map((guide) => {
                const isActive = selectedGuideId === guide.id;
                return (
                  <button
                    key={guide.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => selectFilter(guide.id)}
                    className={`min-h-11 shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33] ${
                      isActive
                        ? "bg-[#173f3a] text-white"
                        : "border border-[#173f3a]/15 bg-white text-[#4e625d] hover:border-[#173f3a]/40 hover:text-[#173f3a]"
                    }`}
                  >
                    {guide.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-10">
            {visibleGuides.map((guide, index) => (
              <InfographicCard
                key={guide.id}
                guide={guide}
                index={index}
                onOpen={setActiveGuide}
              />
            ))}
          </div>

          {selectedGuideId !== "all" && (
            <nav
              aria-label="جابه‌جایی بین راهنماها"
              className="mt-10 flex flex-col gap-3 border-t border-[#173f3a]/12 pt-8 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                {prevGuide && (
                  <button
                    type="button"
                    onClick={() => {
                      selectFilter(prevGuide.id);
                      scrollToTop();
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#173f3a]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#173f3a] transition hover:border-[#173f3a] hover:bg-[#173f3a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
                  >
                    <ArrowRight size={16} aria-hidden="true" />
                    راهنمای قبلی: {prevGuide.shortTitle}
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  selectFilter("all");
                  scrollToTop();
                }}
                className="inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2.5 text-sm font-bold text-[#9e4f33] transition hover:bg-[#173f3a]/5 hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
              >
                نمایش همه راهنماها
              </button>

              <div>
                {nextGuide && (
                  <button
                    type="button"
                    onClick={() => {
                      selectFilter(nextGuide.id);
                      scrollToTop();
                    }}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#173f3a]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#173f3a] transition hover:border-[#173f3a] hover:bg-[#173f3a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
                  >
                    راهنمای بعدی: {nextGuide.shortTitle}
                    <ArrowLeft size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </nav>
          )}
        </section>

        <BookingBand
          id="care-appointments"
          eyebrow="پاسخ‌گویی و نوبت‌دهی"
          title="سؤالی درباره روند بهبودی خود دارید؟"
          description="این راهنماها جایگزین معاینه پزشک نیستند. در صورت مشاهده علائم غیرعادی یا نیاز به هماهنگی جلسه بعدی تماس بگیرید."
          className="print:hidden"
        />
      </main>

      <Footer
        className="print:hidden"
        onBook={scrollToAppointments}
        onOpenSocial={() => setSocialOpen(true)}
        onNavigate={onNavigate}
      />

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={scrollToTop}
            aria-label="بازگشت به بالای صفحه"
            className="fixed bottom-6 left-5 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#173f3a] text-[#edaa7f] shadow-xl shadow-[#071f1d]/25 transition hover:bg-[#9e4f33] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33] print:hidden"
          >
            <ArrowUp size={20} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeGuide && <InfographicModal guide={activeGuide} onClose={() => setActiveGuide(null)} />}
      </AnimatePresence>
      <AnimatePresence>
        {socialOpen && <SocialModal onClose={() => setSocialOpen(false)} />}
      </AnimatePresence>
    </div>
  );
}
