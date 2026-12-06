import Reveal from "./Reveal";
import TiltCard from "./TiltCard";

const display = { fontFamily: "var(--font-poppins), sans-serif" };

type Group = {
  title: string;
  shadow: string;
  style: "code" | "tag";
  variable?: string;
  skills: string[];
};

const groups: Group[] = [
  {
    title: "Frontend",
    shadow: "shadow-brand-red",
    style: "code",
    variable: "frontend",
    skills: ["React", "Next.js", "Angular", "TypeScript", "JavaScript", "HTML5 / CSS3", "Tailwind CSS", "Framer Motion"],
  },
  {
    title: "Backend & Tools",
    shadow: "shadow-[8px_8px_8px_-2px_#000]",
    style: "code",
    variable: "backend",
    skills: ["Spring Boot", "ASP.NET Core", "Node.js", "Python", "FastAPI", "PostgreSQL", "MongoDB", "MySQL", "Git", "Docker"],
  },
  {
    title: "Soft Skills",
    shadow: "shadow-brand",
    style: "code",
    variable: "softSkills",
    skills: ["Problem Solving", "Communication", "System Design", "Team Leadership"],
  },
];

function CodeSnippet({ variable, skills }: { variable: string; skills: string[] }) {
  const lines = [
    <>
      <span className="text-[#e04a4a]">const</span> <span className="text-white">{variable}</span>{" "}
      <span className="text-[#9b9690]">= [</span>
    </>,
    ...skills.map((s, i) => (
      <>
        {"  "}
        <span className="text-[#c4a27a]">&quot;{s}&quot;</span>
        {i < skills.length - 1 && <span className="text-[#9b9690]">,</span>}
      </>
    )),
    <span className="text-[#9b9690]">];</span>,
  ];

  return (
    <pre className="mt-6 overflow-x-auto font-mono text-[13px] leading-[1.75] sm:text-sm">
      <code>
        {lines.map((line, i) => (
          <span key={i} className="block">
            <span aria-hidden className="mr-4 inline-block w-5 select-none text-right text-[#4a4640]">
              {i + 1}
            </span>
            {line}
          </span>
        ))}
      </code>
    </pre>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="w-full bg-[#131210] px-5 py-16 sm:px-8 sm:py-20 md:px-[10%] lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm text-white md:text-xl" style={{ fontFamily: "var(--font-pattaya), cursive" }}>
            Skills
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl" style={display}>
            <span className="text-white">My</span> <span className="text-[#6f6a64]">Expertise</span>
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((g, i) => (
            <li key={g.title} className="flex">
              <Reveal delay={i * 0.12} className="flex w-full">
                <TiltCard glareOpacity={0.03} className={`w-full bg-black/70 p-6 sm:p-8 xl:min-h-[280px] ${g.shadow}`}>
                  <h3 className="text-2xl font-light uppercase text-white sm:text-[1.65rem]" style={display}>
                    {g.title}
                  </h3>
                  {g.style === "tag" ? (
                    <ul className="mt-6 flex flex-wrap gap-2 sm:gap-3">
                      {g.skills.map((s) => (
                        <li key={s} className="border border-white/15 px-3 py-1 text-xs uppercase text-[#d8d3c9] sm:text-sm">
                          {s}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <CodeSnippet variable={g.variable ?? "skills"} skills={g.skills} />
                  )}
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
