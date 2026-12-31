import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  HeartHandshake,
  HeartPulse,
  Loader2,
  Maximize2,
  Menu,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { ToothMark } from "./components/ToothMark";
import { PageHeader } from "./components/PageHeader";
import { BookingBand } from "./components/BookingBand";
import { Footer } from "./components/Footer";
import { SafeImage } from "./components/SafeImage";
import { SocialModal } from "./components/SocialModal";
import { doctors, getDoctorBySlug, type Doctor } from "./data/doctors";
import { CareGuidesPage } from "./pages/CareGuidesPage";
import { DoctorProfilePage } from "./pages/DoctorProfilePage";
import { getDoctorSlugFromRoute, getRoutePath, withBase } from "./utils/routes";
import { updatePageMeta } from "./utils/seo";
import { useModalA11y } from "./utils/useModalA11y";

const HOME_TITLE = "دندانپزشکی نن‌دخدون | لبخند شبیه خودت";
const HOME_DESCRIPTION = "کلینیک دندانپزشکی نن‌دخدون؛ تجربه‌ای آرام، دقیق و متفاوت برای لبخند شما.";

const services = [
  { number: "۰۱", title: "خدمات کودکان", text: "محیطی شاد و آرام برای فرزندان شما، تا تجربه‌ای بدون ترس و خوشایند از دندانپزشکی داشته باشند و سلامت دهانشان تضمین شود." },
  { number: "۰۲", title: "ترمیمی", text: "بازسازی دندان‌های پوسیده یا آسیب‌دیده با مواد باکیفیت و همرنگ دندان، برای بازگرداندن زیبایی و کارایی طبیعی آن‌ها." },
  { number: "۰۳", title: "زیبایی", text: "طراحی لبخندی درخشان و جذاب با استفاده از جدیدترین متدهای ونیر کامپوزیت، لمینت سرامیکی و بلیچینگ." },
  { number: "۰۴", title: "عصب‌کشی", text: "درمان تخصصی ریشه (اندو) با تجهیزات پیشرفته برای حفظ دندان طبیعی شما و رهایی همیشگی از درد دندان." },
  { number: "۰۵", title: "پروتز", text: "جایگزینی دندان‌های از دست رفته با انواع روکش‌های ثابت و متحرک، با ظاهری کاملاً طبیعی و دوام بالا." },
  { number: "۰۶", title: "ایمپلنت", text: "کاشت دندان به روش مدرن؛ بهترین و ماندگارترین جایگزین برای دندان‌های از دست رفته با عملکردی مشابه دندان طبیعی." },
  { number: "۰۷", title: "انواع جراحی", text: "انجام جراحی‌های دندان عقل، لثه و سایر جراحی‌های دهانی با میزان درد کم و دوره نقاهت کوتاه." },
  { number: "۰۸", title: "تشخیص بیماری", text: "معاینه دقیق و چکاپ کامل دهان و دندان برای تشخیص زودرس مشکلات و ضایعات با استفاده از تجهیزات تشخیصی دقیق." },
  { number: "۰۹", title: "روانشناسی کودکان", text: "مدیریت رفتار و کاهش اضطراب کودکان قبل از درمان، برای ایجاد حس امنیت و همکاری بهتر آن‌ها در طول دندانپزشکی." },
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "برای اولین مراجعه چه کاری باید انجام دهم؟",
    a: (
      <>
        کافی است از طریق شماره‌های بزرگسالان (
        <a
          dir="ltr"
          href="tel:+989013770151"
          className="font-bold text-[#173f3a] underline decoration-[#edaa7f] underline-offset-4 tabular-nums transition hover:text-[#9e4f33]"
        >
          ۰۹۰۱ ۳۷۷ ۰۱۵۱
        </a>
        ) یا کودکان (
        <a
          dir="ltr"
          href="tel:+989901303881"
          className="font-bold text-[#173f3a] underline decoration-[#edaa7f] underline-offset-4 tabular-nums transition hover:text-[#9e4f33]"
        >
          ۰۹۹۰ ۱۳۰ ۳۸۸۱
        </a>
        ) که در صفحه قرار دارد تماس بگیرید تا همکاران ما زمان مناسب را با شما هماهنگ کنند.
      </>
    ),
  },
  {
    q: "آیا امکان مشاوره پیش از درمان وجود دارد؟",
    a: "بله، تمام درمان‌ها با معاینه کامل، بررسی تصاویر و گفت‌وگو درباره گزینه‌های درمانی، هزینه و زمان‌بندی آغاز می‌شوند.",
  },
  {
    q: "کلینیک چه روزهایی فعال است؟",
    a: (
      <>
        همه‌روزه از ساعت ۱۰ صبح تا ۸ شب با هماهنگی قبلی پذیرای شما هستیم. برای موارد غیر رزرو وقت نیز می‌توانید با شماره ثابت{" "}
        <a
          dir="ltr"
          href="tel:+982122577341"
          className="font-bold text-[#173f3a] underline decoration-[#edaa7f] underline-offset-4 tabular-nums transition hover:text-[#9e4f33]"
        >
          ۰۲۱-۲۲۵۷۷۳۴۱
        </a>{" "}
        تماس بگیرید.
      </>
    ),
  },
];

const psychologist = {
  title: "عضو تیم ما، ولی نه دندانپزشک!",
  name: "خانم معصومه سلیمانی",
  role: "روانشناس پویشی و روان‌درمانگر کودک و نوجوان",
  highlight: "سابقه ۱۰ سال کار تخصصی",
  credentials: ["درمان اتیسم و اختلالات رشدی", "محقق کودک", "درمانگر پویشی و MBT", "درمانگر Sandplay Therapy"],
  text: "سلامت روان و دندان به هم پیوند خورده‌اند و ترس یا اضطراب می‌تواند مانع یک درمان موفق شود. خانم سلیمانی با تکنیک‌های تخصصی و بازی‌درمانی، فضای کلینیک را برای کودکان (به‌ویژه کودکان دارای اضطراب یا شرایط خاص) امن و آرام می‌کنند تا درمان بدون اشک و استرس انجام شود.",
  img: withBase("images/psychologist.jpg"),
};

function PsychologistSection({ onBook }: { onBook: () => void }) {
  return (
    <section id="psychologist" aria-labelledby="psychologist-heading" className="relative overflow-hidden bg-[#f4e7da]">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#edaa7f]/30 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 right-1/3 h-96 w-96 rounded-full bg-white/60 blur-3xl" />
      <div className="relative mx-auto grid max-w-[1300px] items-center gap-14 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-[2.5rem] rounded-tr-[11rem] bg-[#e9dccd] shadow-2xl shadow-[#173f3a]/15">
            <SafeImage
              src={psychologist.img}
              alt="جلسه بازی‌درمانی روانشناس کودک با یک کودک"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-5 flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-xl shadow-[#173f3a]/10 md:right-8">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#173f3a] text-[#edaa7f]">
              <HeartHandshake size={20} aria-hidden="true" />
            </span>
            <span className="text-sm font-bold leading-tight">{psychologist.highlight}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <p className="eyebrow">روانشناس کلینیک</p>
          <h2 id="psychologist-heading" className="section-title mt-4">{psychologist.title}</h2>
          <div className="mt-9 rounded-[2rem] border border-[#173f3a]/10 bg-white/75 p-7 backdrop-blur-sm md:p-9">
            <h3 className="text-2xl font-extrabold md:text-3xl">{psychologist.name}</h3>
            <p className="mt-2 font-semibold text-[#9e4f33]">{psychologist.role}</p>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="تخصص‌ها و سوابق">
              {psychologist.credentials.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-[#173f3a]/15 bg-[#faf8f2] px-3.5 py-1.5 text-sm font-medium text-[#173f3a]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-8 max-w-2xl text-lg leading-9 text-[#4e625d]">{psychologist.text}</p>
          <button
            type="button"
            onClick={onBook}
            className="mt-9 inline-flex items-center gap-4 rounded-full bg-[#173f3a] px-7 py-4 font-bold text-white transition hover:bg-[#9e4f33] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9e4f33]"
          >
            نوبت دندانپزشکی کودکان
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

const gallery = [
  { src: withBase("images/gallery-01.jpg"), caption: "اتاق درمان اصلی", span: "sm:col-span-2 sm:row-span-2" },
  { src: withBase("images/gallery-02.jpg"), caption: "ابزارهای استریل", span: "" },
  { src: withBase("images/gallery-03.jpg"), caption: "پذیرش کلینیک", span: "" },
  { src: withBase("images/gallery-04.jpg"), caption: "یونیت دندانپزشکی", span: "" },
  { src: withBase("images/gallery-05.jpg"), caption: "پروتکل بهداشت", span: "" },
  { src: withBase("images/gallery-06.jpg"), caption: "فضای درمان کودکان", span: "sm:col-span-2" },
  { src: withBase("images/gallery-07.jpg"), caption: "تجهیزات پیشرفته", span: "" },
  { src: withBase("images/gallery-08.jpg"), caption: "اتاق معاینه دوم", span: "" },
];

function Lightbox({
  index,
  onClose,
  onNavigate,
}: {
  index: number;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const [imgLoading, setImgLoading] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);

  const goPrev = () => onNavigate((index - 1 + gallery.length) % gallery.length);
  const goNext = () => onNavigate((index + 1) % gallery.length);

  useEffect(() => {
    setImgLoading(true);
    setImgFailed(false);
  }, [index]);

  useModalA11y({
    containerRef: dialogRef,
    onClose,
    onKeyDownExtra: (e) => {
      if (e.key === "ArrowLeft") goNext();
      if (e.key === "ArrowRight") goPrev();
    },
  });

  return (
    <motion.div
      ref={dialogRef}
      tabIndex={-1}
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={`تصویر ${gallery[index].caption}`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#071f1d]/92 p-4 backdrop-blur-sm focus:outline-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/25 text-white transition hover:bg-white hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
        aria-label="بستن"
      >
        <X aria-hidden="true" />
      </button>

      <div
        className="relative flex min-h-[240px] w-full max-w-5xl items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {imgLoading && !imgFailed && (
          <div className="absolute inset-0 flex items-center justify-center" role="status" aria-label="در حال بارگذاری تصویر">
            <Loader2 size={32} className="animate-spin text-[#edaa7f]" aria-hidden="true" />
          </div>
        )}
        {imgFailed ? (
          <div className="flex h-64 w-full max-w-md flex-col items-center justify-center rounded-2xl bg-[#0d302d] px-6 text-center text-white/80">
            <p className="font-bold">بارگذاری این تصویر انجام نشد.</p>
            <p className="mt-2 text-sm text-white/70">{gallery[index].caption}</p>
          </div>
        ) : (
          <motion.img
            key={gallery[index].src}
            src={gallery[index].src}
            alt={gallery[index].caption}
            onLoad={() => setImgLoading(false)}
            onError={() => {
              setImgLoading(false);
              setImgFailed(true);
            }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: imgLoading ? 0 : 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
          />
        )}
      </div>

      <div className="mt-6 flex items-center gap-6 text-white" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          onClick={goPrev}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
          aria-label="تصویر قبلی"
        >
          <ChevronRight aria-hidden="true" />
        </button>
        <div className="text-center">
          <p className="font-bold">{gallery[index].caption}</p>
          <p className="mt-1 text-sm text-white/80 tabular-nums">
            {index + 1} از {gallery.length}
          </p>
        </div>
        <button
          type="button"
          onClick={goNext}
          className="grid h-11 w-11 place-items-center rounded-full border border-white/25 transition hover:bg-white hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
          aria-label="تصویر بعدی"
        >
          <ChevronLeft aria-hidden="true" />
        </button>
      </div>
    </motion.div>
  );
}

function DoctorCard({
  doctor,
  index,
  onNavigate,
}: {
  doctor: Doctor;
  index: number;
  onNavigate: (path: string) => void;
}) {
  const doctorPath = `/doctors/${doctor.slug}`;
  const handleDoctorLink = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(doctorPath);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: (index % 2) * 0.1 }}
      className="group flex flex-col"
    >
      <a
        href={withBase(doctorPath)}
        onClick={handleDoctorLink}
        tabIndex={-1}
        aria-hidden="true"
        className="relative block aspect-[4/3] overflow-hidden rounded-t-[10rem] bg-[#efe7da] shadow-lg shadow-[#173f3a]/10"
      >
        <SafeImage
          src={doctor.img}
          alt={doctor.name}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d302d]/90 via-[#0d302d]/25 to-transparent p-5 pt-24">
          <span className="rounded-full bg-[#edaa7f] px-3.5 py-1.5 text-xs font-bold text-[#173f3a]">
            {doctor.exp}
          </span>
        </div>
      </a>
      <div className="flex flex-1 flex-col rounded-b-[2rem] border border-t-0 border-[#173f3a]/12 bg-white/70 p-7 md:p-8">
        <h3 className="text-2xl font-extrabold">{doctor.name}</h3>
        <p className="mt-1.5 font-medium text-[#9e4f33]">{doctor.role}</p>
        <ul className="mt-6 flex-1 space-y-3.5">
          {doctor.bio.map((line, i) => (
            <li key={i} className="flex gap-3 text-[.95rem] leading-8 text-[#5f6f6a]">
              <span aria-hidden="true" className="mt-3.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#edaa7f]" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <a
          href={withBase(doctorPath)}
          onClick={handleDoctorLink}
          aria-label={`مشاهده پروفایل ${doctor.name}`}
          className="mt-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-[#173f3a]/20 px-5 py-2.5 text-sm font-bold transition hover:border-[#173f3a] hover:bg-[#173f3a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
        >
          مشاهده پروفایل
          <ArrowLeft size={16} className="transition group-hover:-translate-x-1" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

function NotFoundPage({
  isDoctorMissing,
  onNavigate,
}: {
  isDoctorMissing: boolean;
  onNavigate: (path: string) => void;
}) {
  const [socialOpen, setSocialOpen] = useState(false);

  useEffect(() => {
    updatePageMeta(
      "صفحه پیدا نشد | دندانپزشکی نن‌دخدون",
      "صفحه مورد نظر در وب‌سایت کلینیک دندانپزشکی نن‌دخدون پیدا نشد."
    );
  }, []);

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-[#faf8f2] text-[#173f3a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#edaa7f] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#173f3a] focus:shadow-xl"
      >
        پرش به محتوای اصلی
      </a>

      <PageHeader
        onNavigate={onNavigate}
        currentPage="not-found"
        backPath="/"
        backLabel="صفحه اصلی"
        showCareLink={true}
      />

      <main id="main-content" className="grid flex-1 place-items-center px-5 py-24 text-center">
        <div className="max-w-lg">
          <p className="eyebrow">خطای ۴۰۴</p>
          <h1 className="mt-3 text-3xl font-black md:text-4xl">
            {isDoctorMissing ? "پزشک مورد نظر پیدا نشد" : "صفحه مورد نظر پیدا نشد"}
          </h1>
          <p className="mt-4 leading-8 text-[#5f6f6a]">
            {isDoctorMissing
              ? "صفحه معرفی مورد نظر در دسترس نیست. می‌توانید لیست کامل پزشکان کلینیک را در صفحه اصلی مشاهده کنید."
              : "آدرس وارد شده در دسترس نیست یا جابه‌جا شده است. می‌توانید به صفحه اصلی بازگردید یا راهنمای مراقبت‌های درمانی را ببینید."}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate(isDoctorMissing ? "/#doctors" : "/")}
              className="inline-flex items-center gap-3 rounded-full bg-[#173f3a] px-7 py-4 font-bold text-white transition hover:bg-[#9e4f33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
            >
              {isDoctorMissing ? "بازگشت به لیست پزشکان" : "بازگشت به صفحه اصلی"}
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate("/care")}
              className="inline-flex items-center gap-2 rounded-full border border-[#173f3a]/25 px-6 py-4 font-bold text-[#173f3a] transition hover:border-[#173f3a] hover:bg-[#173f3a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
            >
              <HeartPulse size={18} aria-hidden="true" />
              مراقبت‌ها
            </button>
          </div>
        </div>
      </main>

      <Footer
        onBook={() => onNavigate("/#appointments")}
        onOpenSocial={() => setSocialOpen(true)}
        onNavigate={onNavigate}
      />
      <AnimatePresence>{socialOpen && <SocialModal onClose={() => setSocialOpen(false)} />}</AnimatePresence>
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState(() => getRoutePath());
  const [menu, setMenu] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [socialOpen, setSocialOpen] = useState(false);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);

  useModalA11y({
    containerRef: mobileDrawerRef,
    onClose: () => setMenu(false),
    enabled: menu,
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMenu(false);
  };

  useEffect(() => {
    const onPopState = () => setRoute(getRoutePath());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const isHomePage = route === "/";
  const isCarePage = route === "/care";
  const doctorSlug = getDoctorSlugFromRoute(route);
  const activeDoctor = doctorSlug ? getDoctorBySlug(doctorSlug) : undefined;

  useEffect(() => {
    if (isHomePage) {
      updatePageMeta(HOME_TITLE, HOME_DESCRIPTION);
    }
  }, [isHomePage]);

  const navigateTo = (target: string) => {
    const [rawPath, hash] = target.split("#");
    const cleanPath = rawPath || "/";
    const fullUrl = `${withBase(cleanPath)}${hash ? `#${hash}` : ""}`;
    window.history.pushState({}, "", fullUrl);
    setRoute(getRoutePath(withBase(cleanPath)));
    setMenu(false);
    setLightbox(null);

    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  const handleCareLink = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    navigateTo("/care");
  };

  const renderPage = () => {
    if (isCarePage) {
      return <CareGuidesPage onNavigate={navigateTo} />;
    }

    if (activeDoctor) {
      return <DoctorProfilePage doctor={activeDoctor} onNavigate={navigateTo} />;
    }

    if (!isHomePage) {
      return <NotFoundPage isDoctorMissing={Boolean(doctorSlug)} onNavigate={navigateTo} />;
    }

    return (
      <div dir="rtl" className="overflow-x-clip bg-[#faf8f2] text-[#173f3a]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#edaa7f] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#173f3a] focus:shadow-xl"
        >
          پرش به محتوای اصلی
        </a>

        <section className="relative min-h-[min(100svh,760px)] overflow-hidden bg-[#0c3532] text-white md:min-h-screen">
          <SafeImage
            src={withBase("images/hero.jpg")}
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover object-[58%_center] sm:object-center"
            fallbackClassName="!bg-[#0c3532]"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-[#0c3532]/95 via-[#0c3532]/60 to-[#0c3532]/10" />

          <header className="relative z-20 mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-5 sm:gap-4 sm:px-5 sm:py-6 md:px-10 lg:px-16">
            <button
              type="button"
              onClick={scrollToTop}
              className="flex shrink-0 items-center gap-2.5 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f] sm:gap-3"
            >
              <ToothMark />
              <span className="leading-tight">
                <b className="block whitespace-nowrap text-lg sm:text-xl">نن‌دخدون</b>
                <small className="hidden whitespace-nowrap text-white/80 sm:block">
                  کلینیک دندانپزشکی
                </small>
              </span>
            </button>

            <nav aria-label="منوی اصلی" className="hidden items-center gap-5 text-sm font-semibold lg:flex xl:gap-7">
              <button type="button" onClick={() => scrollTo("services")} className="shrink-0 whitespace-nowrap transition hover:text-[#edaa7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]">خدمات</button>
              <button type="button" onClick={() => scrollTo("doctors")} className="shrink-0 whitespace-nowrap transition hover:text-[#edaa7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]">پزشکان ما</button>
              <button type="button" onClick={() => scrollTo("psychologist")} className="shrink-0 whitespace-nowrap transition hover:text-[#edaa7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]">روانشناس</button>
              <button type="button" onClick={() => scrollTo("about")} className="shrink-0 whitespace-nowrap transition hover:text-[#edaa7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]">درباره ما</button>
              <button type="button" onClick={() => scrollTo("gallery")} className="shrink-0 whitespace-nowrap transition hover:text-[#edaa7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]">گالری</button>
              <button type="button" onClick={() => scrollTo("contact")} className="shrink-0 whitespace-nowrap transition hover:text-[#edaa7f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]">تماس با ما</button>
              <a
                href={withBase("/care")}
                onClick={handleCareLink}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#edaa7f] px-4 py-2 text-sm font-bold text-[#173f3a] shadow-lg shadow-[#071f1d]/25 transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
              >
                <HeartPulse size={16} aria-hidden="true" />
                مراقبت‌ها
              </a>
            </nav>

            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={withBase("/care")}
                onClick={handleCareLink}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#edaa7f] px-3.5 py-2.5 text-xs font-bold text-[#173f3a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f] sm:text-sm lg:hidden"
              >
                <HeartPulse size={15} aria-hidden="true" />
                مراقبت‌ها
              </a>
              <button
                type="button"
                onClick={() => scrollTo("appointments")}
                className="hidden shrink-0 whitespace-nowrap rounded-full border border-white/40 px-5 py-2.5 text-sm font-bold transition hover:bg-white hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f] sm:block"
              >
                تماس برای نوبت
              </button>
              <button
                type="button"
                onClick={() => setMenu(!menu)}
                aria-expanded={menu}
                aria-controls="mobile-nav"
                aria-label={menu ? "بستن منو" : "باز کردن منو"}
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-white/30 text-white transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f] lg:hidden"
              >
                {menu ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
              </button>
            </div>
          </header>

          <AnimatePresence>
            {menu && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setMenu(false)}
                  className="fixed inset-0 z-40 bg-[#071f1d]/65 backdrop-blur-xs lg:hidden"
                />
                <motion.div
                  ref={mobileDrawerRef}
                  tabIndex={-1}
                  id="mobile-nav"
                  role="dialog"
                  aria-modal="true"
                  aria-label="منوی موبایل"
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="fixed left-4 right-4 top-20 z-50 rounded-3xl bg-[#faf8f2] p-6 text-[#173f3a] shadow-2xl focus:outline-none lg:hidden"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-[#173f3a]/10 pb-3">
                    <span className="text-sm font-extrabold text-[#173f3a]">منوی دسترسی</span>
                    <button
                      type="button"
                      onClick={() => setMenu(false)}
                      aria-label="بستن منو"
                      className="grid h-10 w-10 place-items-center rounded-full text-[#173f3a] transition hover:bg-[#173f3a]/10"
                    >
                      <X size={20} aria-hidden="true" />
                    </button>
                  </div>
                  <nav aria-label="منوی موبایل" className="flex flex-col gap-3 font-bold">
                    <button type="button" onClick={() => scrollTo("services")} className="rounded-xl px-3 py-2 text-right transition hover:bg-[#173f3a]/5">خدمات</button>
                    <button type="button" onClick={() => scrollTo("doctors")} className="rounded-xl px-3 py-2 text-right transition hover:bg-[#173f3a]/5">پزشکان ما</button>
                    <button type="button" onClick={() => scrollTo("psychologist")} className="rounded-xl px-3 py-2 text-right transition hover:bg-[#173f3a]/5">روانشناس</button>
                    <button type="button" onClick={() => scrollTo("about")} className="rounded-xl px-3 py-2 text-right transition hover:bg-[#173f3a]/5">درباره ما</button>
                    <button type="button" onClick={() => scrollTo("gallery")} className="rounded-xl px-3 py-2 text-right transition hover:bg-[#173f3a]/5">گالری</button>
                    <button type="button" onClick={() => scrollTo("contact")} className="rounded-xl px-3 py-2 text-right transition hover:bg-[#173f3a]/5">تماس با ما</button>
                    <div className="mt-2 grid gap-2.5 border-t border-[#173f3a]/10 pt-4">
                      <a
                        href={withBase("/care")}
                        onClick={handleCareLink}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#edaa7f] px-5 py-3 text-center font-bold text-[#173f3a] transition hover:bg-[#173f3a] hover:text-white"
                      >
                        <HeartPulse size={18} aria-hidden="true" />
                        مراقبت‌ها
                      </a>
                      <button
                        type="button"
                        onClick={() => scrollTo("appointments")}
                        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[#173f3a] px-5 py-3 text-center font-bold text-white transition hover:bg-[#9e4f33]"
                      >
                        <Phone size={17} aria-hidden="true" />
                        تماس برای نوبت
                      </button>
                    </div>
                  </nav>
                </motion.div>
              </>
            )}
          </AnimatePresence>

          <div
            id="home"
            className="relative z-10 mx-auto flex min-h-[calc(min(100svh,760px)-92px)] max-w-[1400px] items-end px-5 pb-16 pt-6 md:min-h-[calc(100vh-100px)] md:items-center md:px-10 md:pb-12 lg:px-16"
          >
            <motion.div
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <div className="mb-5 flex items-center gap-3 text-sm text-white/85">
                <span aria-hidden="true" className="h-px w-9 bg-[#edaa7f]" />
                اینجا لبخندها ماندگار می‌شوند
              </div>
              <h1 className="font-black leading-[1.1]">
                <span className="block text-[clamp(3.3rem,11vw,9.5rem)] text-[#edaa7f]">نن‌دخدون</span>
                <span className="mt-3 block text-[clamp(1.85rem,4.2vw,4.25rem)]">بله، درست خوندی</span>
              </h1>
              <p className="mt-7 max-w-xl text-base leading-8 text-white/85 md:text-lg">
                درمان دقیق، تکنولوژی روز و همراهی صمیمانه؛ برای اینکه تجربه دندانپزشکی شما آرام، روشن و مطمئن باشد.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo("appointments")}
                  className="group flex items-center gap-5 rounded-full bg-[#edaa7f] px-7 py-4 font-bold text-[#173f3a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]"
                >
                  تماس برای نوبت
                  <ArrowLeft size={19} className="transition group-hover:-translate-x-1" aria-hidden="true" />
                </button>
                <a
                  href="tel:+982122577341"
                  className="flex items-center gap-3 rounded-full border border-white/35 px-7 py-4 font-bold transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]"
                >
                  <Phone size={18} aria-hidden="true" />
                  تماس با کلینیک
                </a>
              </div>
            </motion.div>
          </div>

          <motion.div
            aria-hidden="true"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2.2 }}
            className="absolute bottom-7 left-8 z-10 hidden text-xs text-white/80 md:flex md:items-center md:gap-3"
          >
            <span className="h-12 w-px bg-white/45" />
            برای کشف بیشتر اسکرول کنید
          </motion.div>
        </section>

        <main id="main-content">
          <BookingBand
            id="appointments"
            title="برای همه لبخندها، کنار شما هستیم"
            description="برای دریافت نوبت و هماهنگی، با شماره ویژه بزرگسالان یا کودکان تماس بگیرید."
          />

          <section id="services" className="mx-auto max-w-[1300px] px-5 py-24 md:px-10 md:py-36">
            <div className="grid gap-14 lg:grid-cols-[.7fr_1.3fr] lg:gap-24">
              <div className="lg:sticky lg:top-24 lg:self-start">
                <p className="eyebrow">خدمات نن‌دخدون</p>
                <h2 className="section-title mt-4">همه‌چیز برای یک لبخند سالم</h2>
                <p className="mt-6 max-w-sm leading-8 text-[#5f6f6a]">
                  از پیشگیری تا درمان‌های تخصصی و زیبایی، هر مسیر درمان با یک معاینه دقیق و توضیح شفاف آغاز می‌شود.
                </p>
              </div>
              <div className="border-t border-[#173f3a]/20">
                {services.map((service, i) => (
                  <motion.div
                    key={service.number}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-70px" }}
                    transition={{ delay: i * 0.05 }}
                    className="group grid gap-3 border-b border-[#173f3a]/20 py-7 sm:grid-cols-[60px_1fr_1.25fr] sm:items-center"
                  >
                    <span className="font-bold text-[#9e4f33] tabular-nums">{service.number}</span>
                    <h3 className="text-xl font-extrabold transition group-hover:text-[#9e4f33] md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="leading-7 text-[#5f6f6a]">{service.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section id="doctors" className="mx-auto max-w-[1150px] px-5 py-24 md:px-10 md:py-36">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">تیم ما</p>
                <h2 className="section-title mt-4">پزشکان ما</h2>
              </div>
              <p className="max-w-md leading-8 text-[#5f6f6a]">
                تیمی از دندانپزشکان متخصص، عمومی و باتجربه؛ همراه شما از اولین معاینه تا آخرین لبخند.
              </p>
            </div>
            <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2">
              {doctors.map((doctor, i) => (
                <DoctorCard key={doctor.slug} doctor={doctor} index={i} onNavigate={navigateTo} />
              ))}
            </div>
          </section>

          <PsychologistSection onBook={() => scrollTo("appointments")} />

          <section id="about" className="bg-[#173f3a] text-white">
            <div className="grid min-h-[720px] lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, scale: 1.04 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
                className="relative min-h-[420px] overflow-hidden lg:min-h-full"
              >
                <SafeImage
                  src={withBase("images/about.jpg")}
                  alt="فضای آرام و مدرن کلینیک دندانپزشکی نن‌دخدون"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </motion.div>
              <div className="flex items-center px-6 py-20 md:px-16 lg:px-[10%]">
                <div className="max-w-xl">
                  <p className="eyebrow !text-[#edaa7f]">داستان ما</p>
                  <h2 className="section-title mt-4 text-white">اینجا، اول از همه شنیده می‌شوید</h2>
                  <p className="mt-7 text-lg leading-9 text-white/80">
                    در نن‌دخدون باور داریم درمان خوب فقط مهارت پزشکی نیست. آگاهی، آرامش و اعتماد شما بخش مهمی از نتیجه است. برای همین پیش از هر اقدامی، با دقت می‌شنویم، شفاف توضیح می‌دهیم و بهترین مسیر را همراه شما انتخاب می‌کنیم.
                  </p>
                  <div className="mt-10 space-y-5 border-t border-white/15 pt-8">
                    <div className="flex items-center gap-4">
                      <ShieldCheck className="text-[#edaa7f]" aria-hidden="true" />
                      <span>استانداردهای سخت‌گیرانه بهداشت و استریلیزاسیون</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Sparkles className="text-[#edaa7f]" aria-hidden="true" />
                      <span>درمان محافظه‌کارانه با نتیجه‌ای طبیعی</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <Clock3 className="text-[#edaa7f]" aria-hidden="true" />
                      <span>احترام به زمان و برنامه‌ریزی دقیق درمان</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[#edaa7f] px-5 py-24 text-[#173f3a] md:px-10 md:py-32">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mx-auto max-w-5xl text-center"
            >
              <span aria-hidden="true" className="text-6xl font-black opacity-30">“</span>
              <h2 className="mx-auto -mt-3 max-w-4xl text-3xl font-black leading-[1.6] md:text-5xl">
                هدف ما فقط درمان دندان نیست؛ می‌خواهیم ترس از دندانپزشکی را برای همیشه از خاطرتان پاک کنیم.
              </h2>
              <button
                type="button"
                onClick={() => scrollTo("appointments")}
                className="mt-10 inline-flex items-center gap-4 rounded-full bg-[#173f3a] px-7 py-4 font-bold text-white transition hover:bg-white hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#173f3a]"
              >
                شروع یک تجربه متفاوت
                <ArrowLeft size={19} aria-hidden="true" />
              </button>
            </motion.div>
          </section>

          <section id="gallery" className="mx-auto max-w-[1300px] px-5 py-24 md:px-10 md:py-36">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">گالری تصاویر</p>
                <h2 className="section-title mt-4">نن‌دخدون‌گرافی</h2>
              </div>
              <p className="max-w-md leading-8 text-[#5f6f6a]">
                فضایی روشن، آرام و کاملاً استریل؛ جایی که تجهیزات به‌روز در خدمت آرامش شما قرار گرفته است.
              </p>
            </div>
            <div className="mt-16 grid auto-rows-[220px] grid-cols-2 gap-4 sm:grid-cols-4">
              {gallery.map((item, i) => (
                <motion.button
                  key={item.src}
                  type="button"
                  onClick={() => setLightbox(i)}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: (i % 4) * 0.07 }}
                  className={`group relative overflow-hidden rounded-2xl bg-[#e9dccd] shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33] ${item.span}`}
                  aria-label={`بزرگ‌نمایی ${item.caption}`}
                >
                  <SafeImage
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[#0d302d]/85 via-[#0d302d]/10 to-transparent opacity-100 transition duration-300 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100" />
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3 text-white opacity-100 transition duration-300 sm:p-4 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100">
                    <span className="text-right text-xs font-bold sm:text-sm">{item.caption}</span>
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#edaa7f] text-[#173f3a]">
                      <Maximize2 size={14} aria-hidden="true" />
                    </span>
                  </span>
                </motion.button>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-4xl px-5 pb-28 md:px-10 md:pb-36">
            <div className="text-center">
              <p className="eyebrow">پرسش‌های متداول</p>
              <h2 className="section-title mt-4">شاید سؤال شما هم باشد</h2>
            </div>
            <div className="mt-14 border-t border-[#173f3a]/20">
              {faqs.map(({ q, a }) => (
                <details key={q} className="group border-b border-[#173f3a]/20 py-1">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-lg font-extrabold md:text-xl">
                    {q}
                    <ChevronDown className="shrink-0 transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="max-w-2xl pb-7 leading-8 text-[#5f6f6a]">{a}</div>
                </details>
              ))}
            </div>
          </section>
        </main>

        <Footer
          id="contact"
          onBook={() => scrollTo("appointments")}
          onOpenSocial={() => setSocialOpen(true)}
        />
        <AnimatePresence>
          {lightbox !== null && (
            <Lightbox index={lightbox} onClose={() => setLightbox(null)} onNavigate={setLightbox} />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {socialOpen && <SocialModal onClose={() => setSocialOpen(false)} />}
        </AnimatePresence>
      </div>
    );
  };

  return <MotionConfig reducedMotion="user">{renderPage()}</MotionConfig>;
}