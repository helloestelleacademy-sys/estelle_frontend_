import * as A from "@/lib/assets";
import { ScaledBox } from "./scaled-box";

type Stage = {
  badge: string;
  badgeClass: string;
  badgeText: string;
  title: string;
  body: string[];
  image: { src: string; alt: string; w: number; h: number; imgClass: string };
};

const stages: Stage[] = [
  {
    badge: "Lvl 1",
    badgeClass: "bg-plum/20 w-[205px]",
    badgeText: "text-plum",
    title: "Build Your Avatar",
    body: ["Audit your digital presence and define the unique voice that sets you apart from the competition"],
    image: {
      src: A.imgWhiskCeda9Dce1C0Ef5A9Fdf445D5C4A96Bc0Dr1,
      alt: "Fingerprint badge",
      w: 388,
      h: 389,
      imgClass: "h-[124.93%] left-[-68.14%] top-[-8.31%] w-[229.83%]",
    },
  },
  {
    badge: "Lvl 20",
    badgeClass: "bg-gold/20 w-[240px]",
    badgeText: "text-plum",
    title: "Complete Daily Missions",
    body: [
      "Forget boring lectures. Build a Streak by completing bite-sized challenges that turn complex strategy into muscle memory",
      " Complete daily challenges and post strategically. Turn passive strangers into active followers.",
    ],
    image: {
      src: A.imgWhisk6935D3Ec05C21Edadb243Ce7523B04F4Dr1,
      alt: "Quest map scroll",
      w: 451,
      h: 312,
      imgClass: "h-[130.57%] left-[-35.55%] top-[-13.93%] w-[165.69%]",
    },
  },
  {
    badge: "MAX LVL",
    badgeClass: "bg-plum w-[304px]",
    badgeText: "text-gold",
    title: "Unlock Career Assets",
    body: [
      "Turn your XP into verified certificates and a portfolio that attracts recruiters and high-paying clients. Get certified, attract high-value international clients, and turn your name into a compounding asset.",
    ],
    image: {
      src: A.imgWhisk895168C9B48C5Da81Bd4242C833986F3Dr1,
      alt: "Golden crown",
      w: 411,
      h: 305,
      imgClass: "h-[165.65%] left-[-59.36%] top-[-36.17%] w-[225.71%]",
    },
  },
];

function StageImage({ s, className, style }: { s: Stage; className?: string; style?: React.CSSProperties }) {
  return (
    <div className={`relative ${className ?? ""}`} style={{ width: s.image.w, height: s.image.h, ...style }} data-stage-img>
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img alt={s.image.alt} className={`absolute max-w-none ${s.image.imgClass}`} src={s.image.src} />
      </div>
    </div>
  );
}

function StageCard({ s, className, style }: { s: Stage; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`flex flex-col items-center rounded-[26.069px] bg-white px-6 py-10 text-center text-plum lg:px-[62.311px] ${className ?? ""}`}
      style={style}
      data-stage-card
    >
      <div className={`flex h-[64px] items-center justify-center rounded-full lg:h-[102px] ${s.badgeClass} max-lg:w-auto max-lg:px-8`}>
        <span className={`text-[32px] leading-[1.48] font-medium whitespace-pre lg:text-[49.462px] ${s.badgeText}`}>{s.badge}</span>
      </div>
      <h3 className="mt-8 font-serif text-[28px] leading-[1.48] font-bold lg:mt-[63.727px] lg:text-[45.317px]">{s.title}</h3>
      <div className="mt-3 text-lg leading-[1.4] lg:mt-[19.826px] lg:text-[33.988px]">
        {s.body.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </div>
  );
}

export function LevelUp() {
  const [s1, s2, s3] = stages;
  return (
    <section className="relative bg-[#faf8fd] pt-16 lg:pt-[65px]">
      {/* 174:96 / 174:98 / 174:99 — heading is centred at x=796 of the 1440 frame */}
      <div className="px-4 text-center lg:translate-x-[76px]" data-reveal>
        <h2 className="relative inline-block font-serif text-[30px] leading-[1.3] font-bold tracking-[0.96px] text-plum sm:text-[48px] sm:leading-[44px]">
          Don&apos;t just learn. <span className="relative inline-block">Level Up.
            <img
              src={A.imgVector7}
              alt=""
              aria-hidden
              className="absolute top-full left-0 mt-[8px] h-[10px] w-full sm:mt-[17px]"
            />
          </span>
        </h2>
        <p className="mt-8 text-base leading-[1.3] font-medium tracking-[0.4856px] text-plum sm:mt-[47px] sm:text-[24.281px] sm:leading-[29.677px]">
          3 stages to transform your reputation from unknown to undeniable
        </p>
      </div>

      {/* Desktop: exact 1440 composition (frame y 1355 → 4239), scaled to fit */}
      <div className="mx-auto mt-[134px] hidden lg:block">
        <ScaledBox width={1440} height={2884} className="mx-auto">
          <div className="absolute top-[355px] left-[318.5px] h-[1926.543px] w-[778.674px]" aria-hidden>
            <div className="absolute inset-[-0.16%_-0.39%_-0.85%_-0.39%]">
              <img alt="" className="block size-full max-w-none" src={A.imgVector8} data-path />
            </div>
          </div>
          <StageImage s={s1} className="!absolute" style={{ left: 196, top: 0 }} />
          <StageCard s={s1} className="!absolute justify-start" style={{ left: 661, top: 0, width: 640, height: 701, paddingTop: 65 }} />
          <StageCard s={s2} className="!absolute justify-start" style={{ left: 153, top: 1073, width: 640, height: 816, paddingTop: 65 }} />
          <StageImage s={s2} className="!absolute" style={{ left: 897, top: 1138 }} />
          <StageImage s={s3} className="!absolute" style={{ left: 130, top: 2145 }} />
          <StageCard s={s3} className="!absolute justify-center" style={{ left: 680, top: 2132, width: 640, height: 752, paddingTop: 78 }} />
        </ScaledBox>
      </div>

      {/* Mobile / tablet: stacked */}
      <div className="mx-auto mt-12 flex max-w-[640px] flex-col gap-12 px-4 pb-4 lg:hidden">
        {stages.map((s) => (
          <div key={s.title} className="flex flex-col items-center gap-6">
            <div className="w-full max-w-[320px]">
              <ScaledBox width={s.image.w} height={s.image.h} className="mx-auto">
                <StageImage s={s} />
              </ScaledBox>
            </div>
            <StageCard s={s} className="w-full" />
          </div>
        ))}
      </div>
    </section>
  );
}
