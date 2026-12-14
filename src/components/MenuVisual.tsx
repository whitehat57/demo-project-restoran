import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import { SvgDishType } from '../types/resto';

interface MenuVisualProps {
  name: string;
  image?: string;
  svgType?: SvgDishType;
  isSoldOut?: boolean;
  className?: string;
}

function DishSvgIllustration({ type }: { type?: SvgDishType }) {
  switch (type) {
    case 'bubur':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full" aria-hidden="true">
          <rect width="160" height="120" fill="#F3EDE4" />
          <ellipse cx="80" cy="70" rx="52" ry="30" fill="#E6DDD0" />
          <ellipse cx="80" cy="64" rx="48" ry="26" fill="#FFFFFF" stroke="#2C1E16" strokeWidth="2.5" />
          <ellipse cx="80" cy="62" rx="40" ry="20" fill="#FAF0DC" />
          <path d="M55 60 Q72 52 92 58 Q104 61 106 66 Q84 74 58 67 Z" fill="#D97706" opacity="0.85" />
          <circle cx="67" cy="59" r="3" fill="#2C1E16" />
          <circle cx="96" cy="62" r="2.5" fill="#15803D" />
          <circle cx="86" cy="54" r="2.5" fill="#15803D" />
          <path d="M98 44 L120 35" stroke="#B45309" strokeWidth="6" strokeLinecap="round" />
          <path d="M104 52 L124 46" stroke="#D97706" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'sambal-matah':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full" aria-hidden="true">
          <rect width="160" height="120" fill="#F3EDE4" />
          <circle cx="80" cy="62" r="42" fill="#2C1E16" />
          <circle cx="80" cy="60" r="36" fill="#FAF7F2" />
          <ellipse cx="70" cy="66" rx="22" ry="15" fill="#FFFFFF" stroke="#E6DDD0" strokeWidth="1.5" />
          <ellipse cx="90" cy="54" rx="18" ry="12" fill="#D97706" />
          <circle cx="88" cy="50" r="4" fill="#DC2626" />
          <circle cx="96" cy="56" r="3.5" fill="#EC4899" />
          <circle cx="82" cy="57" r="3" fill="#16A34A" />
          <circle cx="94" cy="48" r="2.5" fill="#16A34A" />
        </svg>
      );
    case 'es-leci':
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full" aria-hidden="true">
          <rect width="160" height="120" fill="#F3EDE4" />
          <ellipse cx="80" cy="98" rx="30" ry="6" fill="#E6DDD0" />
          <path
            d="M58 28 L102 28 L96 94 Q95 98 80 98 Q65 98 64 94 Z"
            fill="#FFFFFF"
            stroke="#2C1E16"
            strokeWidth="2.5"
          />
          <path d="M61 44 L99 44 L94 92 Q80 95 66 92 Z" fill="#D97706" opacity="0.45" />
          <rect x="68" y="48" width="12" height="12" rx="3" fill="#FFFFFF" opacity="0.85" />
          <rect x="82" y="54" width="11" height="11" rx="3" fill="#FFFFFF" opacity="0.85" />
          <circle cx="75" cy="76" r="7" fill="#FAF7F2" stroke="#D97706" strokeWidth="1.5" />
          <circle cx="88" cy="79" r="6.5" fill="#FAF7F2" stroke="#D97706" strokeWidth="1.5" />
          <path d="M88 18 L82 44" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="70" cy="40" rx="7" ry="3.5" transform="rotate(-25 70 40)" fill="#15803D" />
        </svg>
      );
    case 'klepon-cake':
    default:
      return (
        <svg viewBox="0 0 160 120" className="w-full h-full" aria-hidden="true">
          <rect width="160" height="120" fill="#F3EDE4" />
          <ellipse cx="80" cy="88" rx="46" ry="12" fill="#FFFFFF" stroke="#2C1E16" strokeWidth="2" />
          <path d="M52 50 L108 50 L108 82 L52 82 Z" fill="#4ADE80" opacity="0.7" />
          <rect x="52" y="50" width="56" height="8" fill="#FAF7F2" />
          <rect x="52" y="64" width="56" height="6" fill="#92400E" />
          <path d="M52 50 Q80 42 108 50" fill="#FFFFFF" />
          <circle cx="72" cy="44" r="7" fill="#15803D" />
          <circle cx="88" cy="44" r="7" fill="#16A34A" />
          <path d="M62 50 Q66 64 70 54 Q76 68 82 52 Q90 65 96 50" fill="none" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
}

export const MenuVisual: React.FC<MenuVisualProps> = ({
  name,
  image,
  svgType,
  isSoldOut = false,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-[#F3EDE4] select-none ${className}`}
    >
      {image && !imgError ? (
        <img
          src={image}
          alt={name}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className={`w-full h-full object-cover transition-transform duration-300 ${
            isSoldOut ? 'grayscale opacity-60' : 'group-hover:scale-105'
          }`}
        />
      ) : svgType ? (
        <div
          className={`w-full h-full ${isSoldOut ? 'grayscale opacity-60' : ''}`}
        >
          <DishSvgIllustration type={svgType} />
        </div>
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EDE4] to-[#E6DDD0] text-[#2C1E16]/70 p-2 text-center">
          <Utensils className="w-6 h-6 mb-1 text-[#B45309]" />
          <span className="text-[11px] font-medium leading-tight line-clamp-2">
            {name}
          </span>
        </div>
      )}

      {isSoldOut && (
        <div className="absolute inset-0 bg-[#2C1E16]/45 flex items-center justify-center p-2">
          <span className="px-2.5 py-1 rounded-md bg-[#2C1E16] text-[#FAF7F2] text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-sm">
            Habis / Sold Out
          </span>
        </div>
      )}
    </div>
  );
};
