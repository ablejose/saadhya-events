import { Counter } from "@/components/Counter";
import { stats } from "@/config/stats";

export default function Stats() {
  return (
    <section aria-label="SAADHYA by the numbers" className="bg-emerald py-20 md:py-24">
      <div className="mx-auto max-w-shell px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-4xl text-gold md:text-6xl">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-2 font-sans text-sm tracking-wide text-ivory/80">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
