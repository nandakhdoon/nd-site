import type { MouseEvent } from "react";
import { AtSign, CalendarDays, ChevronLeft, Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { ToothMark } from "./ToothMark";
import { withBase } from "../utils/routes";

interface FooterProps {
  id?: string;
  className?: string;
  onBook: () => void;
  onOpenSocial: () => void;
  onNavigate?: (path: string) => void;
}

export function Footer({ id, className = "", onBook, onOpenSocial, onNavigate }: FooterProps) {
  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!onNavigate || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate("/");
  };

  return (
    <footer
      id={id}
      className={`bg-[#0d302d] px-5 pb-8 pt-16 text-white md:px-10 md:pt-24 ${className}`}
    >
      <div className="mx-auto max-w-[1300px]">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-[1.1fr_.9fr]">
          <div>
            {onNavigate ? (
              <a
                href={withBase("/")}
                onClick={handleHomeClick}
                className="inline-flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]"
              >
                <ToothMark />
                <b className="text-3xl">نن‌دخدون</b>
              </a>
            ) : (
              <div className="flex items-center gap-3">
                <ToothMark />
                <b className="text-3xl">نن‌دخدون</b>
              </div>
            )}
            <h2 className="mt-8 max-w-2xl text-3xl font-black leading-[1.55] md:text-5xl">
              لبخند بعدی، می‌تواند لبخند شما باشد.
            </h2>
            <button
              type="button"
              onClick={onBook}
              className="mt-8 inline-flex items-center gap-4 rounded-full bg-[#edaa7f] px-7 py-4 font-bold text-[#173f3a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]"
            >
              تماس برای نوبت
              <CalendarDays size={20} aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-6 self-end text-white/75">
            <a
              href="tel:+982122577341"
              className="flex items-center gap-4 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f]"
            >
              <Phone className="text-[#edaa7f]" aria-hidden="true" />
              <span>
                <span dir="ltr" className="tabular-nums">۰۲۱-۲۲۵۷۷۳۴۱</span> موارد غیر رزرو وقت
              </span>
            </a>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 shrink-0 text-[#edaa7f]" aria-hidden="true" />
                تهران، خیابان کلاهدوز (دولت)، ساختمان پزشکان نرگس
              </div>
              <div className="flex flex-wrap gap-2.5 pr-10" aria-label="مسیریابی">
                <a
                  href="https://maps.app.goo.gl/FPdRnaCgJ8hoBtsm9"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="مسیریابی با گوگل مپ"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#edaa7f] hover:bg-[#edaa7f] hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                >
                  <Navigation
                    size={15}
                    className="text-[#edaa7f] transition group-hover:text-[#173f3a]"
                    aria-hidden="true"
                  />
                  گوگل مپس
                </a>
                <a
                  href="https://nshn.ir/ac_bv7uXGxuI-C"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="مسیریابی با نشان"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#edaa7f] hover:bg-[#edaa7f] hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                >
                  <Navigation
                    size={15}
                    className="text-[#edaa7f] transition group-hover:text-[#173f3a]"
                    aria-hidden="true"
                  />
                  نشان
                </a>
                <a
                  href="https://balad.ir/p/6go2YO9Hwll6w5"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="مسیریابی با بلد"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-sm font-semibold text-white transition hover:border-[#edaa7f] hover:bg-[#edaa7f] hover:text-[#173f3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                >
                  <Navigation
                    size={15}
                    className="text-[#edaa7f] transition group-hover:text-[#173f3a]"
                    aria-hidden="true"
                  />
                  بلد
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Clock3 className="text-[#edaa7f]" aria-hidden="true" />
              همه‌روزه ساعت ۱۰ صبح تا ۸ شب با هماهنگی قبلی
            </div>
            <button
              type="button"
              onClick={onOpenSocial}
              aria-haspopup="dialog"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#edaa7f] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
            >
              <AtSign size={18} className="text-[#edaa7f]" aria-hidden="true" />
              <span dir="ltr">nan_dakhdoon</span>
              <span className="text-xs font-normal text-white/75">(اینستاگرام و بله)</span>
              <ChevronLeft size={16} className="text-[#edaa7f] transition group-hover:-translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-7 text-xs text-white/75 sm:flex-row sm:justify-between">
          <p>© ۱۴۰۵ کلینیک دندانپزشکی نن‌دخدون</p>
          <p>تمام حقوق محفوظ است.</p>
        </div>
      </div>
    </footer>
  );
}
