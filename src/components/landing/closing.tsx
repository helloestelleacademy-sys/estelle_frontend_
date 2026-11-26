import * as A from "@/lib/assets";
import { ScaledBox } from "./scaled-box";
import { Faq } from "./faq";
import { Logo } from "./logo";

/** Figma 174:457–465 */
export function Personalized() {
  return (
    <section className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 pt-24 lg:flex-row lg:justify-between lg:gap-0 lg:pt-[266px] lg:pr-[165px] lg:pl-[121px]">
      <div data-reveal>
        <p className="max-w-[565px] text-[28px] leading-[1.2] font-semibold text-plum sm:text-[40px]">
          Want personalized services in building your personal brand that becomes a Legacy?
        </p>
        <p className="mt-8 text-[24px] leading-[1.2] font-medium text-plum sm:text-[32px] lg:mt-[43px] lg:ml-[3px]">Send a mail to</p>
        <a href="mailto:info@estellelearning.com" className="mt-3 flex items-start gap-[21px] lg:mt-[12px]">
          <img src={A.imgGroup512969} alt="" width={38} height={37} className="h-[37px] w-[38px]" />
          <span className="text-lg leading-[1.2] text-plum hover:underline sm:text-[24px]">info@estellelearning.com</span>
        </a>
      </div>
      <div
        className="relative aspect-[491/322] w-full max-w-[491px] shrink-0 rounded-[12px] border-[5px] border-gold shadow-[-8px_0px_0px_0px_rgba(120,81,169,0.31)]"
        data-reveal-card
      >
        <div className="absolute inset-0 overflow-hidden rounded-[7px]">
          <img src={A.imgRectangle7} alt="Smiling learner taking notes at his desk" className="size-full object-cover" />
          <div className="absolute inset-0 bg-[rgba(120,82,169,0.15)]" />
        </div>
      </div>
    </section>
  );
}

const reasons = [
  { title: "Become an Influencer", body: "Build your personal brand to impact others and stay top of mind for your clients and recruiters " },
  { title: "Lifetime access to course", body: "You can learn at your own pace, gain practical knowledge and show off your certification on your LinkedIn profile." },
  { title: "Mentorship", body: "Gain access to tutors and have 1-1 growth session to enable you stand out with your Personal brand." },
];

/** Figma 174:466–484. The icon row is one exported SVG (174:467). */
export function WhyEstelle() {
  return (
    <section className="relative px-4 pt-20 lg:pt-[193px]">
      <h2 className="text-center font-serif text-[26px] font-bold text-brand sm:text-[40px] lg:-translate-x-[3px]" data-reveal>
        Why learn personal branding on Estelle?
      </h2>
      <div className="mx-auto mt-10 max-w-[1060px] lg:mt-[74px] lg:-translate-x-[3px]" data-reveal>
        <ScaledBox width={1060} height={102.909} className="mx-auto">
          <img src={A.imgFrame1171275635} alt="" className="block h-[102.909px] w-[1060px]" />
        </ScaledBox>
      </div>
      <div className="mx-auto mt-[44px] hidden max-w-[1340px] text-plum lg:block" data-reveal>
        <div className="relative h-[165px]">
          <p className="absolute top-[7px] left-[60px] w-[320px] text-[27.258px] font-semibold">Become an Influencer</p>
          <p className="absolute top-0 left-[526px] w-[333px] text-[27.258px] font-semibold">Lifetime access to course</p>
          <p className="absolute top-[7px] left-[1080px] w-[159px] text-[27.258px] font-semibold">Mentorship</p>
          <div className="absolute top-[72px] left-[51px] flex items-center gap-[130px] text-center text-[19.778px]">
            <p className="w-[333px] whitespace-pre-wrap">{reasons[0].body}</p>
            <p className="w-[357px]">{reasons[1].body}</p>
            <p className="w-[324px]">{reasons[2].body}</p>
          </div>
        </div>
      </div>
      <div className="mt-2 grid grid-cols-1 gap-6 text-center text-plum sm:grid-cols-3 lg:hidden">
        {reasons.map((r) => (
          <div key={r.title}>
            <p className="text-lg font-semibold">{r.title}</p>
            <p className="mt-2 text-sm">{r.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Figma 174:529 */
export function CommunityBanner() {
  return (
    <section className="mx-auto max-w-[1340px] px-4 pt-16 lg:px-[16px] lg:pt-[72px]">
      <div
        className="flex flex-col items-start gap-8 rounded-[19.278px] bg-gold px-6 py-10 lg:h-[388.448px] lg:flex-row lg:items-center lg:gap-[197px] lg:px-[115px] lg:py-0"
        data-reveal-card
      >
        <div className="text-plum lg:w-[471px]">
          <p className="text-[32px] leading-[1.2] font-semibold sm:text-[48.195px]">
            Ready to build your <br />
            Personal Brand?
          </p>
          <p className="mt-4 text-xl leading-[1.2] font-medium sm:text-[28.917px] lg:mt-[29px] lg:w-[451px]">
            Let your personal brand become
            <br />a legacy with Estelle
          </p>
        </div>
        <a
          href="#"
          className="flex h-[64px] w-full items-center justify-center rounded-[9.639px] bg-brand p-[9.639px] text-xl leading-[1.2] font-medium text-page transition-transform hover:-translate-y-0.5 sm:h-[88px] sm:w-[372px] sm:text-[28.917px] lg:-mt-[39px]"
        >
          Join our Community
        </a>
      </div>
    </section>
  );
}

/** FAQ → Why → banner, with the white band (174:252) that sits behind the lower FAQ rows and the "Why" heading. */
export function FaqToBanner() {
  return (
    <div className="relative pt-24 lg:pt-[172px]">
      <div aria-hidden className="absolute top-[849px] right-0 left-0 hidden h-[483px] bg-white lg:block" />
      <div className="relative">
        <Faq />
        <WhyEstelle />
        <CommunityBanner />
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 bg-plum text-page lg:mt-[82px]">
      <div className="mx-auto max-w-[1440px] px-4 pt-14 pb-10 lg:px-[95px] lg:pt-[58px] lg:pb-[50px]">
        <div className="flex flex-col gap-12 lg:flex-row lg:justify-center lg:gap-[179px]">
          <ul className="flex flex-col gap-5 text-[18.96px] leading-[1.5] font-medium lg:w-[238px] lg:gap-[20px]">
            {["About Us", "FAQs", "Privacy Policy", "Testimonials", "Terms of Use"].map((l, i) => (
              <li key={l} className={i === 4 ? "lg:mt-[14px]" : undefined}>
                <a href="#" className="hover:underline">
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-8 lg:w-[448px] lg:gap-[49px]">
            <p className="text-[18.132px] leading-[21.759px] font-semibold">Subscribe to our Newsletter</p>
            <p className="text-base leading-[21.759px]">
              Estelle is an e-learning platform designed to make <br className="hidden lg:block" />
              personal branding education universally accessible. <br className="hidden lg:block" />
              Be the first to access our discount offers and company updates.
            </p>
            <form action="#" className="flex flex-col gap-[13px] sm:flex-row sm:items-center">
              <label className="sr-only" htmlFor="newsletter-email">
                Email
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="Email here"
                className="h-[50px] w-full rounded-[12px] bg-page p-[14.506px] text-[14.506px] leading-[21.759px] text-plum outline-none placeholder:text-plum/30 sm:w-[285px]"
              />
              <button
                type="submit"
                className="btn-effect h-[50px] rounded-[12px] bg-brand px-[21.759px] text-[14.506px] leading-[21.759px] font-bold text-white drop-shadow-[0px_2px_1px_#7851a9]"
              >
                Subscribe Now
              </button>
            </form>
          </div>
          <div className="flex flex-col gap-6 lg:w-[206px] lg:gap-[39px]">
            <p className="rotate-[0.65deg] text-[18.96px] leading-[1.5] font-semibold">Contact Us</p>
            <div className="flex flex-col gap-[24px] text-[14.506px] leading-[1.5]">
              <a href="mailto:support@estellelearning.com" className="hover:underline">
                support@estellelearning.com
              </a>
              <a href="mailto:info@estellelearning.com" className="hover:underline">
                info@estellelearning.com
              </a>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center gap-6 sm:flex-row sm:justify-between lg:mt-[212px] lg:pr-[142px] lg:pl-[6px]">
          <Logo blockColor="#7851a9" textColor="#faf8fc" />
          <p className="text-base leading-[1.5] lg:translate-x-[48px]">© 2026 estelle. All rights reserved.</p>
          <div className="flex items-center gap-[16px]">
            <a href="#" aria-label="LinkedIn">
              <img src={A.imgMdiLinkedin} alt="" className="size-[24px]" />
            </a>
            <a href="#" aria-label="Instagram" className="relative size-[24px] overflow-clip">
              <img src={A.imgGroup1} alt="" className="absolute inset-[12.5%_12.5%_0.77%_12.5%]" />
            </a>
            <a href="#" aria-label="X (Twitter)" className="relative size-[14px] overflow-clip">
              <span
                className="absolute inset-[4.69%_0]"
                style={{
                  maskImage: `url("${A.imgGroup2}")`,
                  WebkitMaskImage: `url("${A.imgGroup2}")`,
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                  maskPosition: "0px -0.656px",
                  WebkitMaskPosition: "0px -0.656px",
                  maskSize: "14px 14px",
                  WebkitMaskSize: "14px 14px",
                }}
              >
                <img src={A.imgGroup3} alt="" className="absolute inset-0 size-full" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
