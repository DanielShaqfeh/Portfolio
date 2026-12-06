import Reveal from "./Reveal";

const display = { fontFamily: "var(--font-poppins), sans-serif" };

type Experience = {
  role: string;
  company: string;
  url: string;
  location: string;
  dates: string;
  summary?: string;
  projects?: { name: string; description: string }[];
  bullets?: string[];
  tags: string[];
};

const experiences: Experience[] = [
  {
    role: "Software Engineer Intern (Full Stack)",
    company: "EdfaPay",
    url: "https://edfapay.com",
    location: "Riyadh, Saudi Arabia",
    dates: "February 2026 – May 2026",
    projects: [
      {
        name: "Shopping Pages Service",
        description:
          "Developed a Spring Boot microservice for merchant digital storefronts, implementing JWT authentication, merchant-based multi-tenancy, and paginated REST APIs that serve nested page and product data to the core API gateway. Also built the frontend components from the provided designs.",
      },
      {
        name: "Change Data Capture",
        description:
          "Built a Debezium-based pipeline with PostgreSQL to capture and stream transaction events for near real-time tracking and synchronization, alongside dashboard interfaces for analytics and filtering.",
      },
    ],
    tags: ["Spring Boot", "PostgreSQL", "Debezium", "React"],
  },
  {
    role: "Software Engineer Intern (Full Stack)",
    company: "Vardot",
    url: "https://www.vardot.com",
    location: "Amman, Jordan",
    dates: "June 2024 – September 2024",
    summary:
      "Developed web application features, built responsive interfaces, and worked with relational databases.",
    bullets: [
      "Developed responsive user interfaces using Bootstrap.",
      "Designed relational database structures using MySQL.",
      "Implemented backend features in PHP using OOP and MVC principles.",
      "Developed web solutions on Drupal CMS.",
    ],
    tags: ["PHP", "MySQL", "Bootstrap", "Drupal"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-[#131210] px-5 py-16 sm:px-8 sm:py-20 md:px-[10%] lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm text-white md:text-xl" style={{ fontFamily: "var(--font-pattaya), cursive" }}>
            Experience
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl" style={display}>
            <span className="text-white">My</span> <span className="text-[#6f6a64]">Journey</span>
          </h2>
        </Reveal>

        <ol className="relative mt-10 max-w-5xl space-y-12 md:mt-12 md:space-y-16">
          <span aria-hidden className="absolute bottom-0 left-[5px] top-2 w-0.5 bg-[#610a0a]" />
          {experiences.map((exp) => (
            <li key={exp.company} className="group relative pl-7 sm:pl-10">
              <span
                aria-hidden
                className="absolute -left-1.5 top-0 z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#610a0a] bg-[#131210]"
              >
                <span className="h-3 w-3 rounded-full bg-[#610a0a]" />
              </span>
              <Reveal>
                <article className="bg-black/70 p-5 shadow-brand will-change-transform [backface-visibility:hidden] transition-[translate,box-shadow] duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-[8px_8px_8px_-2px_rgba(224,74,74,0.35)] sm:p-8 lg:p-10">
                  <header className="flex flex-col gap-1 lg:flex-row lg:items-start lg:justify-between lg:gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white sm:text-xl">{exp.role}</h3>
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#9b9690] sm:text-base">
                        <a
                          href={exp.url}
                          target="_blank"
                          rel="noreferrer"
                          className="whitespace-nowrap transition-colors duration-300 hover:text-white"
                        >
                          {exp.company}
                        </a>
                        <span aria-hidden className="h-2 w-2 rounded-full border border-white bg-[#e04a4a]" />
                        <span className="whitespace-nowrap">{exp.location}</span>
                      </p>
                    </div>
                    <p className="order-first text-xs text-[#e04a4a] sm:text-sm lg:order-none lg:shrink-0 lg:pt-1">
                      {exp.dates}
                    </p>
                  </header>

                  {exp.summary && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-white sm:mt-8 sm:text-base">{exp.summary}</p>}

                  {exp.projects && (
                    <ul className="mt-6 space-y-6 sm:mt-8">
                      {exp.projects.map((p) => (
                        <li key={p.name}>
                          <p className="flex items-center gap-2 text-sm text-white sm:text-base">
                            <span aria-hidden className="h-1 w-1 rounded-full bg-white" />
                            {p.name}
                          </p>
                          <p className="mt-2 max-w-3xl pl-3 text-xs leading-relaxed text-[#9b9690] sm:text-sm">
                            {p.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}

                  {exp.bullets && (
                    <ul className="mt-4 space-y-3">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex gap-2 text-xs text-white/85 sm:text-sm">
                          <span aria-hidden className="mt-[0.55em] h-1 w-1 shrink-0 rounded-full bg-white" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}

                  <ul className="mt-8 flex flex-wrap gap-2 sm:mt-10 sm:gap-3">
                    {exp.tags.map((t) => (
                      <li key={t} className="border border-white/15 px-3 py-1 text-xs text-[#d8d3c9] sm:text-sm">
                        {t}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
