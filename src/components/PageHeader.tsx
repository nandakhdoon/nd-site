import type { MouseEvent } from "react";
import { ArrowRight, HeartPulse, Phone } from "lucide-react";
import { ToothMark } from "./ToothMark";
import { withBase } from "../utils/routes";

interface PageHeaderProps {
  onNavigate: (path: string) => void;
  onBook?: () => void;
  currentPage?: "care" | "doctor" | "not-found";
  backPath?: string;
  backLabel?: string;
  showCareLink?: boolean;
  className?: string;
}

export function PageHeader({
  onNavigate,
  onBook,
  currentPage,
  backPath = "/",
  backLabel = "صفحه اصلی",
  showCareLink = true,
  className = "",
}: PageHeaderProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <header className={`bg-[#173f3a] text-white ${className}`}>
      <div className="mx-auto flex max-w-[1300px] items-center justify-between gap-3 px-4 py-5 sm:gap-4 sm:px-5 sm:py-6 md:px-10">
        <a
          href={withBase("/")}
          onClick={(e) => handleLinkClick(e, "/")}
          className="flex shrink-0 items-center gap-2.5 text-right focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#edaa7f] sm:gap-3"
        >
          <ToothMark />
          <span className="leading-tight">
            <b className="block whitespace-nowrap text-lg sm:text-xl">نن‌دخدون</b>
            <small className="hidden whitespace-nowrap text-white/80 sm:block">
              کلینیک دندانپزشکی
            </small>
          </span>
        </a>

        <nav aria-label="ناوبری صفحه" className="flex items-center gap-2 sm:gap-3">
          <a
            href={withBase(backPath)}
            onClick={(e) => handleLinkClick(e, backPath)}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f] md:inline-flex"
          >
            <ArrowRight size={16} aria-hidden="true" />
            {backLabel}
          </a>

          {showCareLink && (
            <a
              href={withBase("/care")}
              onClick={(e) => handleLinkClick(e, "/care")}
              aria-current={currentPage === "care" ? "page" : undefined}
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2.5 text-xs font-bold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f] sm:px-4 sm:text-sm ${
                currentPage === "care"
                  ? "bg-white text-[#173f3a]"
                  : "bg-[#c56f50] text-white hover:bg-white hover:text-[#173f3a]"
              }`}
            >
              <HeartPulse size={15} aria-hidden="true" />
              مراقبت‌ها
            </a>
          )}

          {onBook && (
            <button
              type="button"
              onClick={onBook}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#edaa7f] px-3.5 py-2.5 text-xs font-bold text-[#173f3a] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#edaa7f] sm:px-5 sm:text-sm"
            >
              <Phone size={14} className="sm:hidden" aria-hidden="true" />
              <span className="sm:hidden">نوبت</span>
              <span className="hidden sm:inline">تماس برای نوبت</span>
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
