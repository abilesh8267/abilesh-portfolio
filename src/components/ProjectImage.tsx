import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ProjectImageProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
}

export function ProjectImage({ src, alt, title, className = '' }: ProjectImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F7F4FC] via-[#EFE9FA] to-[#E6DCF7] p-6 text-center ${className}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white/80 text-[#6D28D9] shadow-sm">
          <Layers className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="font-display text-lg font-medium text-[#2E1065]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
