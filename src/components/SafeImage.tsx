import { useState, type ImgHTMLAttributes } from 'react';
import { Box } from 'lucide-react';

export interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  fallbackClassName = '',
  style,
  ...rest
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || '3D artwork preview'}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#18181B] via-[#121215] to-[#09090B] text-[#A1A1AA] select-none ${className} ${fallbackClassName}`}
        style={style}
      >
        <Box className="w-8 h-8 opacity-60" strokeWidth={1.5} />
        {(fallbackLabel || alt) && (
          <span className="text-xs uppercase tracking-widest px-4 text-center opacity-70">
            {fallbackLabel || alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      style={style}
      onError={() => setHasError(true)}
      {...rest}
    />
  );
}
