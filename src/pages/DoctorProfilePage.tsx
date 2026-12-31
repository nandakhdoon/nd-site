import { useEffect, useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Clock3, ShieldCheck, Sparkles } from "lucide-react";
import { PageHeader } from "../components/PageHeader";
import { BookingBand } from "../components/BookingBand";
import { Footer } from "../components/Footer";
import { SafeImage } from "../components/SafeImage";
import { SocialModal } from "../components/SocialModal";
import { doctors, type Doctor } from "../data/doctors";
import { updatePageMeta } from "../utils/seo";
import { withBase } from "../utils/routes";

interface DoctorProfilePageProps {
  doctor: Doctor;
  onNavigate: (path: string) => void;
}

export function DoctorProfilePage({ doctor, onNavigate }: DoctorProfilePageProps) {
  const [socialOpen, setSocialOpen] = useState(false);
  const otherDoctors = doctors.filter((item) => item.slug !== doctor.slug);

  useEffect(() => {
    updatePageMeta(
      `${doctor.name} | ${doctor.role} | دندانپزشکی نن‌دخدون`,
      doctor.seoDescription
    );
  }, [doctor]);

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const scrollToAppointments = () => {
    document.getElementById("doctor-appointment")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div dir="rtl" className="min-h-screen overflow-x-clip bg-[#faf8f2] text-[#173f3a]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-[#edaa7f] focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-[#173f3a] focus:shadow-xl"
      >
        پرش به محتوای اصلی
      </a>

      <PageHeader
        onNavigate={onNavigate}
        onBook={scrollToAppointments}
        currentPage="doctor"
        backPath="/#doctors"
        backLabel="بازگشت به پزشکان"
        showCareLink={true}
      />

      <main id="main-content">
        <section className="mx-auto max-w-[1300px] px-5 pb-20 pt-10 md:px-10 md:pb-28 md:pt-14">
          <nav aria-label="مسیر صفحه" className="mb-10 flex flex-wrap items-center gap-2 text-sm text-[#5f6f6a]">
            <a
              href={withBase("/")}
              onClick={(e) => handleLinkClick(e, "/")}
              className="transition hover:text-[#173f3a]"
            >
              خانه
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={withBase("/#doctors")}
              onClick={(e) => handleLinkClick(e, "/#doctors")}
              className="transition hover:text-[#173f3a]"
            >
              پزشکان ما
            </a>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#173f3a]">
              {doctor.name}
            </span>
          </nav>

          <div className="grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-20">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative mx-auto w-full max-w-md lg:max-w-none"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-b-[2rem] rounded-t-[11rem] bg-[#efe7da] shadow-2xl shadow-[#173f3a]/12">
                <SafeImage
                  src={doctor.img}
                  alt={doctor.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d302d]/85 via-[#0d302d]/20 to-transparent p-6 pt-24">
                  <span className="inline-block rounded-full bg-[#edaa7f] px-4 py-1.5 text-sm font-bold text-[#173f3a]">
                    {doctor.exp}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <p className="eyebrow">معرفی پزشک</p>
              <h1 className="section-title mt-3 text-[#173f3a]">{doctor.name}</h1>
              <p className="mt-4 text-xl font-bold text-[#9e4f33] md:text-2xl">{doctor.role}</p>
              <p className="mt-7 max-w-2xl text-lg leading-9 text-[#4e625d]">{doctor.intro}</p>

              <div className="mt-8 rounded-[2rem] border border-[#173f3a]/12 bg-white/80 p-7 md:p-8">
                <h2 className="text-xl font-extrabold text-[#173f3a]">سوابق و افتخارات حرفه‌ای</h2>
                <ul className="mt-5 space-y-3.5">
                  {doctor.bio.map((line, index) => (
                    <li key={index} className="flex items-start gap-3 text-base leading-8 text-[#4e625d]">
                      <span aria-hidden="true" className="mt-3.5 h-2 w-2 shrink-0 rounded-full bg-[#edaa7f]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-8 text-base font-extrabold text-[#173f3a]">حوزه‌های تخصصی و تمرکز درمان</h3>
                <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="حوزه‌های تخصصی">
                  {doctor.focusAreas.map((area) => (
                    <li
                      key={area}
                      className="rounded-full border border-[#173f3a]/15 bg-[#faf8f2] px-4 py-2 text-sm font-semibold text-[#173f3a]"
                    >
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-9 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={scrollToAppointments}
                  className="group inline-flex items-center gap-4 rounded-full bg-[#173f3a] px-7 py-4 font-bold text-white transition hover:bg-[#9e4f33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
                >
                  تماس برای نوبت با {doctor.name}
                  <ArrowLeft size={19} className="transition group-hover:-translate-x-1" aria-hidden="true" />
                </button>
                <a
                  href={withBase("/#doctors")}
                  onClick={(e) => handleLinkClick(e, "/#doctors")}
                  className="inline-flex items-center gap-3 rounded-full border border-[#173f3a]/25 px-7 py-4 font-bold text-[#173f3a] transition hover:border-[#173f3a] hover:bg-[#173f3a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
                >
                  مشاهده همه پزشکان
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="border-y border-[#173f3a]/10 bg-[#f4e7da]/55 py-16 md:py-20">
          <div className="mx-auto grid max-w-[1300px] gap-6 px-5 md:grid-cols-3 md:px-10">
            <div className="rounded-3xl bg-white/80 p-7">
              <ShieldCheck className="text-[#9e4f33]" size={26} aria-hidden="true" />
              <h2 className="mt-4 text-lg font-extrabold">معاینه دقیق و طرح درمان شفاف</h2>
              <p className="mt-2 leading-8 text-[#5f6f6a]">
                پیش از آغاز درمان، تمامی گزینه‌ها، مراحل و زمان‌بندی به‌صورت کامل و شفاف توضیح داده می‌شود.
              </p>
            </div>
            <div className="rounded-3xl bg-white/80 p-7">
              <Sparkles className="text-[#9e4f33]" size={26} aria-hidden="true" />
              <h2 className="mt-4 text-lg font-extrabold">حفظ بافت طبیعی و آرامش بیمار</h2>
              <p className="mt-2 leading-8 text-[#5f6f6a]">
                اولویت در تمامی جلسات درمانی، انجام کار با دقت بالا، کمترین میزان استرس و حفظ سلامت ماندگار دندان است.
              </p>
            </div>
            <div className="rounded-3xl bg-white/80 p-7">
              <Clock3 className="text-[#9e4f33]" size={26} aria-hidden="true" />
              <h2 className="mt-4 text-lg font-extrabold">هماهنگی منظم و احترام به زمان</h2>
              <p className="mt-2 leading-8 text-[#5f6f6a]">
                پذیرش همه‌روزه از ساعت ۱۰ صبح تا ۸ شب با هماهنگی قبلی برای جلوگیری از معطلی شما انجام می‌شود.
              </p>
            </div>
          </div>
        </section>

        <BookingBand
          id="doctor-appointment"
          title={`هماهنگی وقت با ${doctor.name}`}
          description={`برای دریافت نوبت و هماهنگی، با شماره ویژه ${
            doctor.appointmentType === "children" ? "دندانپزشکی کودکان" : "دندانپزشکی بزرگسالان"
          } یا بخش مربوطه تماس بگیرید.`}
          highlightType={doctor.appointmentType}
        />

        <section className="mx-auto max-w-[1300px] px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">تیم پزشکی نن‌دخدون</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">سایر پزشکان کلینیک</h2>
            </div>
            <a
              href={withBase("/#doctors")}
              onClick={(e) => handleLinkClick(e, "/#doctors")}
              className="inline-flex w-fit items-center gap-2 text-sm font-bold text-[#9e4f33] transition hover:text-[#173f3a]"
            >
              مشاهده در صفحه اصلی
              <ArrowLeft size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {otherDoctors.map((other) => (
              <article
                key={other.slug}
                className="group flex flex-col overflow-hidden rounded-[2rem] border border-[#173f3a]/12 bg-white/75"
              >
                <a
                  href={withBase(`/doctors/${other.slug}`)}
                  onClick={(e) => handleLinkClick(e, `/doctors/${other.slug}`)}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="relative aspect-[4/3] overflow-hidden bg-[#efe7da]"
                >
                  <SafeImage
                    src={other.img}
                    alt={other.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0d302d]/85 via-[#0d302d]/15 to-transparent p-4 pt-16">
                    <span className="rounded-full bg-[#edaa7f] px-3 py-1 text-xs font-bold text-[#173f3a]">
                      {other.exp}
                    </span>
                  </div>
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold">{other.name}</h3>
                  <p className="mt-1 text-sm font-medium text-[#9e4f33]">{other.role}</p>
                  <a
                    href={withBase(`/doctors/${other.slug}`)}
                    onClick={(e) => handleLinkClick(e, `/doctors/${other.slug}`)}
                    aria-label={`مشاهده پروفایل ${other.name}`}
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-[#173f3a]/20 px-4 py-2 text-sm font-bold transition hover:border-[#173f3a] hover:bg-[#173f3a] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
                  >
                    مشاهده پروفایل
                    <ArrowLeft size={15} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer
        onBook={scrollToAppointments}
        onOpenSocial={() => setSocialOpen(true)}
        onNavigate={onNavigate}
      />
      <AnimatePresence>{socialOpen && <SocialModal onClose={() => setSocialOpen(false)} />}</AnimatePresence>
    </div>
  );
}
