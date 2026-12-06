import { Star } from "lucide-react";

export default function StarRating({ value, onChange, size = 20 }) {
  const interactive = Boolean(onChange);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={!interactive}
          onClick={() => onChange?.(star)}
          aria-label={`${star} sao`}
          className={`${interactive ? "cursor-pointer" : "cursor-default"} disabled:cursor-default`}
        >
          <Star
            size={size}
            className={
              star <= value
                ? "fill-yellow-400 text-yellow-400"
                : "text-stone-300"
            }
            aria-hidden="true"
          />
        </button>
      ))}
    </div>
  );
}
