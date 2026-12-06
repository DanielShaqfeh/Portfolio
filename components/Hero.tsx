import IntroPanel from "./IntroPanel";
import ExploreMore from "./ExploreMore";
import ResumeButton from "./ResumeButton";
import Navbar from "./Navbar";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100dvh] w-full flex-col gap-4 overflow-hidden bg-[#131210] md:block md:h-screen md:min-h-[600px]">
      <div className="relative md:absolute md:inset-x-0 md:top-0">
        <img
          src="/team.jpg"
          alt="Daniel with the ASU team holding the university banner"
          className="block h-auto w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-b from-transparent to-[#131210]" />
      </div>

      <Navbar />

      <ResumeButton />

      <IntroPanel />

      <ExploreMore />

    </section>
  );
}
