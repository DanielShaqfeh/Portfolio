import { Radio } from "lucide-react";
import { GithubIcon } from "./icons";
import Reveal from "./Reveal";

const display = { fontFamily: "var(--font-poppins), sans-serif" };

type Project = {
  name: string;
  description: string;
  image: string;
  imagePosition?: string;
  tags: string[];
  github: string;
  demo?: string;
};

const projects: Project[] = [
  {
    name: "Toleena Rose",
    description:
      "Toleena Rose is an Arabic RTL chalet reservation platform featuring booking management, dynamic pricing, staff administration, printable tickets, and analytics.",
    image: "/projects/toleena-rose.jpg",
    imagePosition: "object-top",
    tags: ["React", "TypeScript", "Tailwind", "Node.js", "PostgreSQL", "Docker"],
    github: "https://github.com/DanielShaqfeh/toleena-rose-reservations",
  },
  {
    name: "Zaki Shaqfeh Art",
    description:
      "A responsive art portfolio showcasing artworks through a modern gallery, featuring cloud-based image storage and dynamic content management.",
    image: "/projects/zaki-shaqfeh-art.jpg",
    imagePosition: "object-center",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL", "Cloudinary"],
    github: "https://github.com/DanielShaqfeh/zaki-shaqfeh-art",
  },
  {
    name: "Old Portfolio",
    description:
      "A personal portfolio website built to showcase my background, skills, and projects through a clean and responsive interface.",
    image: "/projects/old-portfolio.jpg",
    imagePosition: "object-center",
    tags: ["React", "JavaScript"],
    github: "https://github.com/DanielShaqfeh/Old-Portfolio",
    demo: "https://portfolio-theta-puce-24.vercel.app/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-[#131210] px-5 py-16 sm:px-8 sm:py-20 md:px-[10%] lg:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm text-white md:text-xl" style={{ fontFamily: "var(--font-pattaya), cursive" }}>
            Projects
          </p>
          <h2 className="mt-2 text-3xl font-bold md:text-4xl" style={display}>
            <span className="text-white">My</span> <span className="text-[#6f6a64]">Projects</span>
          </h2>
        </Reveal>

        <ul className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <li key={p.name} className="flex">
              <Reveal delay={i * 0.12} className="flex w-full">
                <article className="group flex w-full flex-col overflow-hidden bg-black/70 shadow-brand will-change-transform [backface-visibility:hidden] transition-[translate] duration-500 ease-in-out hover:-translate-y-2">
                  <div className="aspect-[2/1] overflow-hidden">
                    <img
                      src={p.image}
                      alt={`Screenshot of ${p.name}`}
                      loading="lazy"
                      className={`h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110 ${p.imagePosition ?? "object-top"}`}
                    />
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#e04a4a] sm:text-xl">{p.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#9b9690]">{p.description}</p>

                    <ul className="mt-6 flex flex-wrap gap-2">
                      {p.tags.map((t) => (
                        <li key={t} className="border border-white/15 px-3 py-1 text-xs text-[#d8d3c9] sm:text-sm">
                          {t}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center gap-8 pt-8">
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-lg italic text-white transition-colors duration-300 hover:text-[#e04a4a]"
                        style={display}
                      >
                        GitHub
                        <GithubIcon size={18} />
                      </a>
                      {p.demo !== undefined && (
                        <a
                          href={p.demo || "#projects"}
                          target={p.demo ? "_blank" : undefined}
                          rel="noreferrer"
                          className="flex items-center gap-2 text-lg italic text-[#e04a4a] transition-colors duration-300 hover:text-white"
                          style={display}
                        >
                          Live Demo
                          <Radio size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
