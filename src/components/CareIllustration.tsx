import type { CareGuide } from "../data/careGuides";

export function CareIllustration({ id, className = "h-24 w-24" }: { id: CareGuide["id"]; className?: string }) {
  switch (id) {
    case "extraction":
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#f4e7da" />
          <path
            d="M34 31c5.2-4 10-0.4 14-0.4s8.8-3.6 14 0.4c8 6.2 2.4 18.6-0.5 25.4-2.5 5.8-2.2 15.6-7.6 15.6-3.7 0-2.6-10.8-5.9-10.8s-2.2 10.8-5.9 10.8c-5.4 0-5.1-9.8-7.6-15.6-2.9-6.8-8.5-19.2-0.5-25.4Z"
            fill="#ffffff"
            stroke="#173f3a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <rect x="54" y="20" width="22" height="22" rx="11" fill="#173f3a" />
          <path d="M65 25v12M59 31h12" stroke="#edaa7f" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M25 69c6 4 14 6 23 6s17-2 23-6" stroke="#c56f50" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 4" />
        </svg>
      );
    case "root-canal":
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#f4e7da" />
          <path
            d="M32 28c5.5-4.2 10.8-0.2 16-0.2s10.5-4 16 0.2c8.6 6.6 2.8 19.8-0.6 27.2-2.8 6.2-2.4 18.8-8.2 18.8-4 0-3-12-7.2-12s-3.2 12-7.2 12c-5.8 0-5.4-12.6-8.2-18.8-3.4-7.4-9.2-20.6-0.6-27.2Z"
            fill="#ffffff"
            stroke="#173f3a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M42.5 41.5c0-3.2 2.4-5.2 5.5-5.2s5.5 2 5.5 5.2c0 4.5-1.6 6.5-1.4 11.5.2 6.8 3.2 12.2 3.2 16.5M42.5 41.5c0 4.5 1.6 6.5 1.4 11.5-.2 6.8-3.2 12.2-3.2 16.5"
            stroke="#c56f50"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="48" cy="41.5" r="3.4" fill="#edaa7f" />
        </svg>
      );
    case "children-extraction":
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#e6efe9" />
          <path
            d="M31 33c6-4.4 11.4-.2 17-.2s11-4.2 17 .2c9 6.6 2.8 19.6-.7 26.8-2.8 5.8-2.4 15.2-8.4 15.2-4.2 0-3.2-10-7.9-10s-3.7 10-7.9 10c-6 0-5.6-9.4-8.4-15.2-3.5-7.2-9.7-20.2-.7-26.8Z"
            fill="#ffffff"
            stroke="#173f3a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="41.5" cy="46.5" r="2.2" fill="#173f3a" />
          <circle cx="54.5" cy="46.5" r="2.2" fill="#173f3a" />
          <path d="M42.5 53.5c1.8 2 3.8 2.8 5.5 2.8s3.7-.8 5.5-2.8" stroke="#c56f50" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx="35.5" cy="51.5" r="2.6" fill="#edaa7f" fillOpacity="0.6" />
          <circle cx="60.5" cy="51.5" r="2.6" fill="#edaa7f" fillOpacity="0.6" />
          <rect x="55" y="18" width="22" height="22" rx="11" fill="#173f3a" />
          <path d="M66 23v12M60 29h12" stroke="#edaa7f" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case "fluoride-varnish":
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#f4e7da" />
          <path
            d="M32 30c5.5-4.2 10.8-0.2 16-0.2s10.5-4 16 0.2c8.6 6.6 2.8 19.6-0.6 26.8-2.8 6-2.4 17.2-8.2 17.2-4 0-3-11-7.2-11s-3.2 11-7.2 11c-5.8 0-5.4-11.2-8.2-17.2-3.4-7.2-9.2-20.2-0.6-26.8Z"
            fill="#ffffff"
            stroke="#173f3a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M48 39c4.5 6 8.5 10.2 8.5 14.5a8.5 8.5 0 0 1-17 0C39.5 49.2 43.5 45 48 39Z"
            fill="#edaa7f"
            stroke="#173f3a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M68 20c3.6 0 7 1.4 9 2.6v7.4c0 5.4-3.7 9.8-9 11.4-5.3-1.6-9-6-9-11.4v-7.4c2-1.2 5.4-2.6 9-2.6Z" fill="#173f3a" />
          <path d="M64.5 30.5l2.5 2.5 4.5-5" stroke="#edaa7f" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "children-crown":
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#e6efe9" />
          <path
            d="M31 39c6-4.2 11.4-.2 17-.2s11-4 17 .2c8.6 6.2 2.8 18-.7 24.8-2.8 5.4-2.4 13.8-8.4 13.8-4.2 0-3.2-9-7.9-9s-3.7 9-7.9 9c-6 0-5.6-8.4-8.4-13.8-3.5-6.8-9.3-18.6-.7-24.8Z"
            fill="#ffffff"
            stroke="#173f3a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="41.5" cy="51.5" r="2.2" fill="#173f3a" />
          <circle cx="54.5" cy="51.5" r="2.2" fill="#173f3a" />
          <path d="M42.5 58c1.8 2 3.8 2.8 5.5 2.8s3.7-.8 5.5-2.8" stroke="#c56f50" strokeWidth="2.3" strokeLinecap="round" />
          <path
            d="M33 34l4.5-11 10.5 7 10.5-7 4.5 11H33Z"
            fill="#edaa7f"
            stroke="#173f3a"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="37.5" cy="22" r="2" fill="#173f3a" />
          <circle cx="48" cy="29" r="2" fill="#173f3a" />
          <circle cx="58.5" cy="22" r="2" fill="#173f3a" />
        </svg>
      );
    case "children-amalgam":
      return (
        <svg viewBox="0 0 96 96" className={className} fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="40" fill="#f4e7da" />
          <path
            d="M31 32c6-4.4 11.4-.2 17-.2s11-4.2 17 .2c9 6.6 2.8 19.6-.7 26.8-2.8 5.8-2.4 15.2-8.4 15.2-4.2 0-3.2-10-7.9-10s-3.7 10-7.9 10c-6 0-5.6-9.4-8.4-15.2-3.5-7.2-9.7-20.2-.7-26.8Z"
            fill="#ffffff"
            stroke="#173f3a"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M38.5 34.5c3.2-2.2 6.4-.8 9.5-.8s6.3-1.4 9.5.8c2.6 1.8 2 6.4-1.5 8.5-2.6 1.6-5.2 1.8-8 1.8s-5.4-.2-8-1.8c-3.5-2.1-4.1-6.7-1.5-8.5Z"
            fill="#98aba6"
            stroke="#173f3a"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M42.5 36.8c2-.8 4-.8 6-.4" stroke="#faf8f2" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.85" />
          <circle cx="41.5" cy="52.5" r="2.1" fill="#173f3a" />
          <circle cx="54.5" cy="52.5" r="2.1" fill="#173f3a" />
          <path d="M42.5 58.5c1.8 1.8 3.8 2.6 5.5 2.6s3.7-.8 5.5-2.6" stroke="#c56f50" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}
