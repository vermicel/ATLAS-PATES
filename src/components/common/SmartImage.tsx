import { useState } from 'react';
import { Wheat } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  priority?: boolean;
  aspectClass?: string;
}

/**
 * Resilient image component enforcing:
 *   - Lazy loading below the fold / eager high-priority for hero
 *   - Zero broken image frames via styled editorial fallback
 *   - Clean `referrerPolicy="no-referrer"` for external Cloudinary URLs
 */
export function SmartImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackLabel,
  priority = false,
  aspectClass = '',
}: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-[#EFEAE0] text-[#525B54] ${aspectClass} ${containerClassName}`}
      >
        <Wheat className="h-7 w-7 stroke-[1.35] text-[#B59240] mb-2" aria-hidden="true" />
        <span className="text-xs tracking-wide px-4 text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFEAE0] ${aspectClass} ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
