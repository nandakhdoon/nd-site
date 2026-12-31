import { useEffect, useRef, useState } from "react";
import { Check, Clock3, Copy, Phone } from "lucide-react";

export type AppointmentDepartment = "adults" | "children";

interface BookingBandProps {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  highlightType?: AppointmentDepartment;
  className?: string;
}

const DEPARTMENTS: {
  type: AppointmentDepartment;
  label: string;
  title: string;
  displayNumber: string;
  rawNumber: string;
  telHref: string;
  ariaLabel: string;
}[] = [
  {
    type: "adults",
    label: "رزرو نوبت",
    title: "دندانپزشکی بزرگسالان",
    displayNumber: "۰۹۰۱ ۳۷۷ ۰۱۵۱",
    rawNumber: "09013770151",
    telHref: "tel:+989013770151",
    ariaLabel: "تماس برای رزرو نوبت دندانپزشکی بزرگسالان",
  },
  {
    type: "children",
    label: "رزرو نوبت",
    title: "دندانپزشکی کودکان",
    displayNumber: "۰۹۹۰ ۱۳۰ ۳۸۸۱",
    rawNumber: "09901303881",
    telHref: "tel:+989901303881",
    ariaLabel: "تماس برای رزرو نوبت دندانپزشکی کودکان",
  },
];

export function BookingBand({
  id,
  eyebrow = "رزرو نوبت",
  title,
  description,
  highlightType,
  className = "",
}: BookingBandProps) {
  const [copiedType, setCopiedType] = useState<AppointmentDepartment | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = async (type: AppointmentDepartment, rawNumber: string) => {
    try {
      await navigator.clipboard.writeText(rawNumber);
    } catch {
      const input = document.createElement("input");
      input.value = rawNumber;
      input.setAttribute("readonly", "");
      input.style.position = "fixed";
      input.style.opacity = "0";
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand("copy");
      } finally {
        document.body.removeChild(input);
      }
    }

    setCopiedType(type);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <section id={id} className={`scroll-mt-8 bg-[#173f3a] text-white ${className}`}>
      <div className="mx-auto grid max-w-[1300px] gap-10 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow !text-[#edaa7f]">{eyebrow}</p>
          <h2 className="mt-3 text-3xl font-black leading-[1.4] md:text-4xl">{title}</h2>
          <p className="mt-4 max-w-md leading-8 text-white/80">{description}</p>
          <p className="mt-5 inline-flex items-center gap-2.5 text-sm font-medium text-white/80">
            <Clock3 size={17} className="shrink-0 text-[#edaa7f]" aria-hidden="true" />
            <span>همه‌روزه ساعت ۱۰ صبح تا ۸ شب با هماهنگی قبلی</span>
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {DEPARTMENTS.map((dept) => {
            const isHighlighted = highlightType === dept.type;
            const isCopied = copiedType === dept.type;

            return (
              <div
                key={dept.type}
                className={`flex min-h-40 flex-col justify-between rounded-2xl border p-6 transition ${
                  isHighlighted
                    ? "border-[#edaa7f] bg-white/10"
                    : "border-white/20 bg-white/[0.02] hover:border-[#edaa7f]/70"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm text-white/80">{dept.label}</span>
                      {isHighlighted && (
                        <span className="rounded-full bg-[#edaa7f] px-2.5 py-0.5 text-xs font-bold text-[#173f3a]">
                          شماره ویژه این پزشک
                        </span>
                      )}
                    </div>
                    <span className="mt-1.5 block text-lg font-bold">{dept.title}</span>
                  </div>
                  <a
                    href={dept.telHref}
                    aria-label={dept.ariaLabel}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#edaa7f] text-[#173f3a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                  >
                    <Phone size={19} aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={dept.telHref}
                    dir="ltr"
                    className="text-xl font-semibold text-[#edaa7f] tabular-nums transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                    aria-label={dept.ariaLabel}
                  >
                    {dept.displayNumber}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(dept.type, dept.rawNumber)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-white/25 px-3 py-1.5 text-xs font-semibold text-white/90 transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f]"
                    aria-label={`کپی شماره ${dept.title}`}
                  >
                    {isCopied ? (
                      <>
                        <Check size={14} className="text-[#edaa7f]" aria-hidden="true" />
                        کپی شد
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        کپی شماره
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
        <div role="status" aria-live="polite" className="sr-only">
          {copiedType === "adults"
            ? "شماره دندانپزشکی بزرگسالان کپی شد."
            : copiedType === "children"
              ? "شماره دندانپزشکی کودکان کپی شد."
              : ""}
        </div>
      </div>
    </section>
  );
}
