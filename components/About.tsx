import TiltCard from "./TiltCard";
import CountUp from "./CountUp";
import Reveal from "./Reveal";

const display = { fontFamily: "var(--font-poppins), sans-serif" };

const stats = [
  { to: 6, prefix: "", suffix: "th", label: "JCPC 2025\n(National Rank)" },
  { to: 10, prefix: "+", suffix: "", label: "Programming Contests" },
  { to: 6, prefix: "+", suffix: "", label: "Awards" },
];

export default function About() {
  return (
    <section id="about" className="w-full bg-[#131210] px-5 py-16 sm:px-8 sm:py-20 md:px-[10%] lg:py-28">
      <Reveal className="mx-auto flex max-w-6xl flex-col items-center gap-14 lg:flex-row lg:justify-between lg:gap-12">
        <div className="w-full max-w-xl">
          <p
            className="text-sm text-white md:text-xl"
            style={{ fontFamily: "var(--font-pattaya), cursive" }}
          >
            About Me
          </p>

          <h2 className="mt-6 uppercase italic leading-[0.95]" style={display}>
            <span className="block text-[clamp(2.5rem,12.5vw,5.5rem)] text-white lg:text-[clamp(4.5rem,7vw,5.5rem)] [text-shadow:8px_8px_8px_rgba(0,0,0,0.6)]">
              Software
            </span>
            <span className="block text-[clamp(2.5rem,12.5vw,5.5rem)] text-[#3d3a36] lg:text-[clamp(4.5rem,7vw,5.5rem)] [text-shadow:8px_8px_8px_rgba(0,0,0,0.6)]">
              Engineer
            </span>
          </h2>

          <p className="mt-8 max-w-[420px] text-base leading-relaxed text-[#9b9690] md:text-lg">
            Competitive programmer who has taken part in programming contests as both
            a contestant and tech support. I enjoy solving coding challenges and
            building real solutions.
          </p>

          <dl className="mt-12 grid max-w-[560px] grid-cols-3 gap-3 sm:gap-6 md:mt-14 md:gap-8">
            {stats.map(({ to, prefix, suffix, label }, i) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd>
                  <CountUp
                    to={to}
                    prefix={prefix}
                    suffix={suffix}
                    delay={i * 0.15}
                    className="block text-3xl italic text-white md:text-4xl"
                    style={display}
                  />
                  <span className="mt-2 block whitespace-pre-line text-[11px] uppercase text-[#9b9690] min-[360px]:text-xs sm:text-sm md:text-base">
                    {label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <TiltCard className="order-first aspect-[3/4] w-[240px] shrink-0 shadow-brand sm:w-[300px] lg:order-last">
          <img
            src="/profile.jpg"
            alt="Portrait of Daniel Shaqfeh"
            className="h-full w-full object-cover"
          />
        </TiltCard>
      </Reveal>
    </section>
  );
}
