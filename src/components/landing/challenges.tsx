import * as A from "@/lib/assets";

const courses = [
  { level: "Starter", title: "Identifying your unfair advantage", time: "15m", difficulty: "Easy", dot: A.imgEllipse140, tag: "Free", xp: false, locked: false },
  { level: "Pro", title: "LinkedIn Algorithm Mastery", time: "15m", difficulty: "Hard", dot: A.imgEllipse141, tag: "500 XP", xp: true, locked: false },
  { level: "Advanced", title: "Client Conversion System", time: "60m", difficulty: "Hard", dot: A.imgEllipse142, tag: "700 XP", xp: true, locked: true },
];

export function Challenges() {
  return (
    <section id="courses" className="bg-[#faf8fd] pt-20 lg:pt-[132px]">
      <div className="px-4 text-center lg:-translate-x-[11px]" data-reveal>
        <h2 className="font-serif text-[30px] leading-[1.3] font-bold tracking-[0.96px] text-plum sm:text-[48px] sm:leading-[44px]">
          Choose Your Challenge
        </h2>
        <p className="mt-6 text-base font-medium tracking-[0.4856px] text-plum sm:mt-[50px] sm:text-[24.281px] sm:leading-[29.677px] lg:translate-x-[16px]">
          Complete quests. Earn XP. Build your Legacy
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-[1440px] px-4 lg:mt-[66px] lg:px-[102px]">
        <div className="grid grid-cols-1 justify-items-center gap-[15px] md:grid-cols-2 xl:grid-cols-3">
          {courses.map((c) => (
            <article
              key={c.title}
              className="relative w-full max-w-[394px] overflow-clip rounded-[12px] bg-white px-[18px] pt-[20px] pb-[29px]"
              data-reveal-item
            >
              <div className="relative h-[214px] overflow-hidden rounded-[12px]">
                <img
                  src={A.imgRectangle6}
                  alt=""
                  className="absolute top-[-15.52%] left-0 h-[131.15%] w-[100.13%] max-w-none"
                />
                <div className="absolute inset-0 bg-black/20" />
              </div>
              <div className="px-[17px]">
                <div className="mt-[27px] flex items-start justify-between">
                  <p className="text-base leading-[1.48] font-medium text-plum">{c.level}</p>
                  <span className="relative -mt-[7px] mr-[-8px] flex h-[30px] w-[92px] items-center rounded-[14.87px] bg-gold/42 pl-[30px] text-[12px] leading-[1.48] font-medium text-plum">
                    {c.xp && <img src={A.imgLightning} alt="" className="absolute top-[8px] left-[12px] size-[14px]" />}
                    {c.tag}
                  </span>
                </div>
                <h3 className="mt-[14px] min-h-[62px] text-[24px] leading-[1.3] font-semibold whitespace-pre-wrap text-plum">{c.title}</h3>
                <div className="mt-[16px] flex items-center gap-[24px]">
                  <div className="flex items-center gap-[8px]">
                    <img src={A.imgClock} alt="" className="size-[28px]" />
                    <span className="text-base leading-[1.48] font-medium text-plum">{c.time}</span>
                  </div>
                  <div className="flex items-center gap-[6px]">
                    <img src={c.dot} alt="" className="size-[8px]" />
                    <span className="text-base leading-[1.48] font-medium text-plum">{c.difficulty}</span>
                  </div>
                </div>
                <a
                  href="#"
                  className={`btn-effect mt-[29px] flex h-[70px] items-center justify-center rounded-[12px] text-[24px] leading-[1.48] font-bold transition-transform hover:-translate-y-0.5 ${
                    c.locked ? "bg-brand text-page drop-shadow-[0px_2px_1px_#7851a9]" : "bg-gold text-black drop-shadow-[0px_2px_1px_#f4d03e]"
                  }`}
                >
                  {c.locked ? "Unlock Access" : "Start Challenge"}
                </a>
              </div>
            </article>
          ))}
        </div>

        <a href="#" className="group mt-10 inline-flex items-center gap-[24px] lg:mt-[59px] lg:ml-[9px]">
          <span className="font-poppins text-[22px] font-medium text-plum sm:text-[29.78px]">View More</span>
          <span className="flex h-[20.836px] w-[24.309px] items-center justify-center transition-transform group-hover:translate-x-1">
            <span className="block h-[24.309px] w-[20.836px] flex-none rotate-90">
              <img src={A.imgVector} alt="" className="block size-full max-w-none" />
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
