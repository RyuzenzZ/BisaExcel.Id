import { Star } from "lucide-react";

interface TestimoniCardProps {
  name: string;
  role: string;
  quote: string;
}

export function TestimoniCard({ name, role, quote }: TestimoniCardProps) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="premium-glass rounded-lg p-5">
      <div className="flex items-start gap-4">
        <div className="grid size-12 shrink-0 place-items-center rounded-lg bg-emerald-300/10 font-heading font-bold text-emerald-200 ring-1 ring-emerald-200/20">
          {initials}
        </div>
        <div>
          <h3 className="font-heading text-lg font-bold text-white">{name}</h3>
          <p className="text-sm text-white/52">{role}</p>
          <div className="mt-2 flex gap-1 text-yellow-300">
            {[1, 2, 3, 4, 5].map((item) => (
              <Star key={item} className="size-4 fill-current" />
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-sm leading-7 text-white/65">
        &ldquo;{quote}&rdquo;
      </p>
    </article>
  );
}
