import { StarIcon } from 'lucide-react';

export function StarRating({ value, onPick }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((t) => (
        <button
          key={t}
          type="button"
          aria-label={`${t} star`}
          disabled={!onPick}
          onClick={() => onPick?.(t)}
          className="active:scale-90"
        >
          <StarIcon
            className={`h-8 w-8 ${t <= value ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`}
          />
        </button>
      ))}
    </div>
  );
}
