import * as A from "@/lib/assets";
import { Logo } from "./logo";
import { ProfileCard } from "./profile-card";
import { StartQuestForm } from "./start-quest";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Pricing", href: "#pricing" },
  { label: "Courses", href: "#courses" },
  { label: "Support", href: "#faq" },
];

const MARQUEE = "Trusted by 100+ of learners in 10+ countries around the world";

export function Hero() {
  return (
    <section id="about" className="relative overflow-hidden lg:h-[1035px]">
      {/* 174:13 background gradient + 174:37 soft-light texture */}
      <div
        className="absolute inset-0"
        style={{ backgroundImage: "linear-gradient(105.31deg, #faf8fd 43.926%, #7852a9 282.99%)" }}
      />
      <img
        src={A.imgWhisk818C9C8C07C9D5E9E4D4240A7297Eb4Ddr1}
        alt=""
        className="pointer-events-none absolute top-[-4px] left-1/2 h-[1039px] w-[1906px] max-w-none -translate-x-1/2 object-cover mix-blend-soft-light lg:left-[-407px] lg:translate-x-0"
      />

      <div className="relative mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-[120px]">
        {/* Nav 174:14 */}
        <nav className="flex items-center justify-between gap-4 pt-6 lg:pt-[58px]" data-reveal-nav>
          <Logo blockColor="#341e4c" textColor="#341e4c" />
          <ul className="hidden items-center gap-[35.877px] text-[16.069px] font-medium text-plum md:flex">
            {navLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="transition-opacity hover:opacity-70">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2 sm:gap-[20.501px]">
            <a
              href="/sign-in"
              className="flex h-11 items-center justify-center rounded-[10.251px] border-2 border-plum px-3 text-sm font-medium sm:px-4 text-plum transition-colors hover:bg-plum/5 sm:h-[51.253px] sm:w-[153.758px] sm:text-[21.642px]"
            >
              Login
            </a>
            <a
              href="/create-account"
              className="flex h-11 items-center justify-center rounded-[10.251px] bg-gold px-3 text-sm font-medium sm:px-4 text-plum transition-transform hover:-translate-y-0.5 sm:h-[51.253px] sm:w-[153.758px] sm:text-[21.642px]"
            >
              Sign Up
            </a>
          </div>
        </nav>

        <div className="flex flex-col gap-10 pt-12 pb-10 lg:flex-row lg:items-start lg:justify-between lg:gap-0 lg:pt-[130px] lg:pb-0">
          {/* Left column */}
          <div className="text-center lg:w-[688px] lg:shrink-0 lg:text-left">
            <h1
              className="relative font-serif text-[32px] leading-[1.2] font-bold text-plum sm:text-[56px] lg:-ml-[2px] lg:text-[64px]"
              data-reveal
            >
              You already have the skill, build your{" "}
              <span className="box-decoration-clone bg-gold px-1">personal brand</span>{" "}
              and tell your{" "}
              <span className="relative inline-block">
                <span aria-hidden className="absolute inset-x-[-6px] top-[0.09em] bottom-[-0.02em] bg-gold" />
                <span className="relative">story</span>
              </span>
            </h1>
            <p
              className="mx-auto mt-6 max-w-[544px] text-lg leading-[1.42] text-plum sm:text-[24px] sm:leading-[34px] lg:mt-[36px] lg:ml-[6px]"
              data-reveal
            >
              Attract global opportunities, build influence, and transform your personal brand through guided
              courses and resources.
            </p>

            <div data-reveal><StartQuestForm /></div>

            {/* 174:48 lifetime access */}
            <div className="mt-8 flex items-center gap-4 sm:gap-[24px] lg:mt-[45px]" data-reveal>
              <img src={A.imgInfinity} alt="" width={44} height={44} className="size-9 shrink-0 sm:size-11" />
              <p className="text-sm font-semibold text-brand/40 uppercase sm:text-[19.778px]">
                Life time learning access to Courses and AI resources
              </p>
            </div>
          </div>

          {/* 174:56 profile card */}
          <div className="mx-auto w-full max-w-[549px] lg:mx-0 lg:-mt-[35px] lg:mr-[-41px]" data-reveal-card>
            <ProfileCard />
          </div>
        </div>
      </div>

      {/* 174:47 / 131 / 132 trust marquee */}
      <div className="relative overflow-hidden py-6 lg:absolute lg:top-[908px] lg:right-0 lg:left-0 lg:py-0">
        <div className="marquee-track flex w-max">
          {Array.from({ length: 6 }).map((_, i) => (
            <p
              key={i}
              aria-hidden={i > 0}
              className="w-[760px] shrink-0 text-center font-serif text-[17px] leading-[44px] font-bold tracking-[0.48px] text-brand uppercase opacity-30 sm:w-[1056px] sm:text-[24px] lg:w-[1142px]"
            >
              {MARQUEE}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
