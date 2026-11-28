import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  const scrollToExplore = () => {
    document.getElementById("explore")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="my-6 overflow-hidden rounded-3xl bg-amber-50">
      <div className="grid items-center gap-12 px-6 py-10 sm:px-10 lg:grid-cols-[9fr_11fr] lg:gap-14 lg:py-14">
        {}
        <div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-green-700">
            Chia sẻ niềm vui nấu ăn
          </p>

          <h1 className="font-sans text-4xl font-bold leading-tight tracking-tight text-green-950 sm:text-5xl">
            Nấu ngon mỗi ngày,
            <span className="italic text-green-700"> theo cách của bạn.</span>
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-stone-600">
            Khám phá những công thức tuyệt vời, biến nguyên liệu quen thuộc
            thành món ăn đầy cảm hứng.
          </p>

          <button
            type="button"
            onClick={scrollToExplore}
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-green-700 px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-green-800"
          >
            Khám phá công thức
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>
        </div>

        {}
        <div className="relative">
          <div
            className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-green-200"
            aria-hidden="true"
          />

          <img
            src="/images/hero-dish.jpg"
            alt="Mâm cơm với các món ăn ngon"
            className="relative h-72 w-full rounded-3xl bg-stone-200 object-cover shadow-xl sm:h-96 lg:h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}
