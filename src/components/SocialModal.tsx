import { useRef } from "react";
import { motion } from "framer-motion";
import { ArrowUpLeft, X } from "lucide-react";
import { useModalA11y } from "../utils/useModalA11y";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" />
    </svg>
  );
}

function BaleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path
        d="M12 2.75C6.89 2.75 2.75 6.72 2.75 11.62c0 2.53 1.11 4.81 2.89 6.43l-.67 3.04a.65.65 0 0 0 .92.73l3.18-1.48c.92.28 1.9.43 2.93.43 5.11 0 9.25-3.97 9.25-8.87 0-4.9-4.14-9.15-9.25-9.15Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 11.8c.9-1.5 2.15-2.1 3.35-1.35 1.1.68 1.25 2.15 2.4 2.75 1.05.55 2.1-.1 2.75-1.4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SocialModal({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDivElement>(null);
  useModalA11y({ containerRef: dialogRef, onClose });

  return (
    <motion.div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-labelledby="social-modal-title"
      className="fixed inset-0 z-[100] grid place-items-center bg-[#082d29]/75 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-md rounded-[2rem] bg-[#faf8f2] p-7 text-[#173f3a] shadow-2xl focus:outline-none md:p-9"
        initial={{ y: 28, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full text-[#173f3a] transition hover:bg-[#173f3a]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
          aria-label="بستن"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <p className="eyebrow">شبکه‌های اجتماعی</p>
        <h2 id="social-modal-title" className="mt-2 text-2xl font-black md:text-3xl">
          همراه ما در <span dir="ltr" className="text-[#9e4f33]">@nan_dakhdoon</span>
        </h2>
        <p className="mt-2.5 text-sm leading-7 text-[#5f6f6a]">
          برای مشاهده نمونه‌کارها، نکات مراقبتی و ارتباط سریع، صفحه یا کانال مورد نظر را انتخاب کنید.
        </p>

        <div className="mt-7 grid gap-3.5">
          <a
            href="https://www.instagram.com/nan_dakhdoon/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-[#173f3a]/15 bg-white px-5 py-4 transition hover:border-[#c56f50] hover:bg-[#fdf5ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9e4f33]"
          >
            <span className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-tr from-[#f58529] via-[#dd2a7b] to-[#8134af] text-white shadow-sm">
                <InstagramIcon />
              </span>
              <span>
                <span className="block text-base font-extrabold text-[#173f3a]">اینستاگرام</span>
                <span dir="ltr" className="block text-xs font-medium text-[#5f6f6a]">@nan_dakhdoon</span>
              </span>
            </span>
            <ArrowUpLeft size={18} className="text-[#5f6f6a] transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#9e4f33]" aria-hidden="true" />
          </a>

          <a
            href="https://ble.ir/nan_dakhdoon/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl border border-[#173f3a]/15 bg-white px-5 py-4 transition hover:border-[#173f3a] hover:bg-[#eef7f4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173f3a]"
          >
            <span className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#00b894] text-white shadow-sm">
                <BaleIcon />
              </span>
              <span>
                <span className="block text-base font-extrabold text-[#173f3a]">بله</span>
                <span dir="ltr" className="block text-xs font-medium text-[#687873]">ble.ir/nan_dakhdoon</span>
              </span>
            </span>
            <ArrowUpLeft size={18} className="text-[#687873] transition group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#173f3a]" aria-hidden="true" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  );
}
