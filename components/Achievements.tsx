import { FileText } from "lucide-react";
import Reveal from "./Reveal";

const display = { fontFamily: "var(--font-poppins), sans-serif" };

type Award = {
  event: string;
  title: string;
  description: string;
  image: string;
  imagePosition: string;
  certificate?: string;
};

const awards: Award[] = [
  {
    event: "Jordan Collegiate Programming Contest",
    title: "JCPC 2025 – 6th Place",
    description:
      "Secured a top-10 national ranking, placing 6th out of 96 competing teams across the kingdom.",
    image: "/awards/jcpc-2025.jpg",
    imagePosition: "object-center",
    certificate: "/certificates/jcpc-2025.pdf",
  },
  {
    event: "Amman Regional Contest",
    title: "Amman CPC 2025",
    description:
      "Finished in the top 14 at the regional qualifiers to secure a spot in the national finals.",
    image: "/awards/amman-cpc-2025.jpg",
    imagePosition: "object-[center_40%]",
    certificate: "/certificates/amman-cpc-2025.pdf",
  },
  {
    event: "Jordan Collegiate Programming Contest",
    title: "JCPC 2023 – 19th Place",
    description:
      "Achieved 19th place in the national programming contest, qualifying for regional representation.",
    image: "/awards/jcpc-2023.jpg",
    imagePosition: "object-center",
    certificate: "/certificates/jcpc-2023.pdf",
  },
  {
    event: "Hour of Code #5",
    title: "HOC 5 Winner",
    description:
      "Won 1st place in the fast-paced algorithmic challenge during the official Hour of Code event.",
    image: "/awards/hoc-5.jpg",
    imagePosition: "object-center",
  },
  {
    event: "Hour of Code #4",
    title: "HOC 4 Runner-up",
    description:
      "Finished as the runner-up in the first official Hour of Code problem-solving competition.",
    image: "/awards/hoc-4.jpg",
    imagePosition: "object-[center_45%]",
  },
  {
    event: "ASU Coding Cup #8",
    title: "ACC 8 – 3rd Place",
    description:
      "Placed 3rd in the inaugural ASU Coding Cup, laying the foundation for competitive growth.",
    image: "/awards/acc-8.jpg",
    imagePosition: "object-[center_60%]",
  },
];

const certificates = [
  {
    name: "The Complete Full-Stack Web Development Bootcamp",
    url: "https://www.udemy.com/certificate/UC-cfc7330a-0e1e-4920-887c-6660c984d0a7/",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="w-full bg-[#131210] px-5 py-16 sm:px-8 sm:py-20 md:px-[10%] lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm text-white md:text-xl" style={{ fontFamily: "var(--font-pattaya), cursive" }}>
            Achievements
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl" style={display}>
            <span className="text-white">My</span> <span className="text-[#6f6a64]">Awards</span>
          </h2>
        </Reveal>

        <ul className="mt-10 grid auto-rows-fr gap-8 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {awards.map((a, i) => (
            <li key={a.title} className="flex">
              <Reveal delay={(i % 3) * 0.12} className="flex w-full">
                <article className="group flex w-full flex-col overflow-hidden bg-black/70 shadow-brand will-change-transform [backface-visibility:hidden] transition-[translate] duration-500 ease-in-out hover:-translate-y-2">
                  <div className="aspect-[7/4] overflow-hidden">
                    <img
                      src={a.image}
                      alt={`${a.title}: ${a.event}`}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 ${a.imagePosition}`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs text-[#e04a4a] sm:text-sm">{a.event}</p>
                    <h3 className="mt-2 text-xl font-light uppercase text-white sm:text-2xl" style={display}>
                      {a.title}
                    </h3>
                    <p className="mt-4 text-sm leading-relaxed text-[#9b9690]">{a.description}</p>

                    {/* Awards without a certificate keep this space (hidden) so every card is the same height. */}
                    <div
                      aria-hidden={a.certificate === undefined}
                      className={`mt-auto pt-10 ${a.certificate === undefined ? "invisible" : ""}`}
                    >
                      <p className="text-sm text-white">Certificate</p>
                      <a
                        href={a.certificate || "#achievements"}
                        target={a.certificate ? "_blank" : undefined}
                        rel="noreferrer"
                        className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[#e04a4a] transition-colors duration-300 hover:text-white"
                      >
                        <FileText size={14} />
                        Open Document
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mt-14">
          <h3 className="text-lg uppercase tracking-[0.12em] text-white" style={display}>
            Courses
          </h3>
          <ul className="mt-3 space-y-3">
            {certificates.map((c) => (
              <li key={c.name} className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="text-sm font-bold text-white sm:text-base" style={display}>
                  {c.name}
                </span>
                <a
                  href={c.url || "#achievements"}
                  target={c.url ? "_blank" : undefined}
                  rel="noreferrer"
                  className="bg-black px-3 py-1 text-xs font-semibold text-[#e04a4a] shadow-brand transition-colors duration-300 hover:text-white"
                >
                  View Credential
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
