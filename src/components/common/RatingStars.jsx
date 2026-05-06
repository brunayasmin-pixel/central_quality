import React, { useState } from 'react';
import { Star } from 'lucide-react';

// ─── Read-only star display ───────────────────────────────────────────────────

export function StarRating({ value, max = 5 }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < value ? 'fill-amber-400 text-amber-400' : 'text-gray-600'}
        />
      ))}
    </div>
  );
}

// ─── Interactive star picker (for forms) ──────────────────────────────────────

export function StarPicker({ value, onChange }) {
  const [hovered, setHovered] = useState(null);
  const displayed = hovered ?? value;

  return (
    <div className="flex items-center gap-1.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < displayed;
        return (
          <button
            key={i}
            type="button"
            onClick={() => onChange(i + 1)}
            onMouseEnter={() => setHovered(i + 1)}
            onMouseLeave={() => setHovered(null)}
            className="transition-transform duration-100 hover:scale-110 focus:outline-none"
            aria-label={`Nota ${i + 1}`}
          >
            <Star
              size={30}
              className={`transition-colors duration-150 ${
                filled
                  ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.5)]'
                  : 'text-gray-600 hover:text-amber-400/50'
              }`}
            />
          </button>
        );
      })}
      {value > 0 && (
        <span className="ml-2 text-sm font-semibold text-amber-400">
          {value}/5
        </span>
      )}
    </div>
  );
}
