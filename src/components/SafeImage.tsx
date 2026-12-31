import { useEffect, useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackClassName?: string;
  fallbackText?: string;
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackClassName = "",
  fallbackText,
  onError,
  ...props
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt || undefined}
        className={`flex flex-col items-center justify-center gap-2 bg-[#e9dccd] p-4 text-center text-[#5f6f6a] ${className} ${fallbackClassName}`}
      >
        <ImageOff size={24} className="opacity-60" aria-hidden="true" />
        {(fallbackText || alt) && (
          <span className="max-w-[14rem] text-xs font-semibold leading-5">
            {fallbackText || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
      {...props}
    />
  );
}
