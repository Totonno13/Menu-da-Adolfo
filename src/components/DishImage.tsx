import { useState } from 'react';
import { Utensils } from 'lucide-react';

interface DishImageProps {
  src?: string;
  alt: string;
  className?: string;
}

export function DishImage({ src, alt, className = '' }: DishImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EEF1F5] text-[#526071] p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-6 h-6 opacity-50 mb-2" strokeWidth={1.5} />
        <span className="text-xs text-center leading-snug max-w-[160px]">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover bg-[#EEF1F5] ${className}`}
    />
  );
}
