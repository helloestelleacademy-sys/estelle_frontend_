import * as A from "@/lib/assets";
import { ScaledBox } from "./scaled-box";

const softShadow =
  "0px 224.519px 62.797px 0px rgba(161,145,182,0),0px 143.658px 57.635px 0px rgba(161,145,182,0.01),0px 80.861px 48.173px 0px rgba(161,145,182,0.05),0px 36.13px 36.13px 0px rgba(161,145,182,0.09),0px 8.602px 19.785px 0px rgba(161,145,182,0.1)";
const orgShadow =
  "0px 209.228px 58.52px 0px rgba(161,145,182,0),0px 133.874px 53.71px 0px rgba(161,145,182,0.01),0px 75.354px 44.892px 0px rgba(161,145,182,0.05),0px 33.669px 33.669px 0px rgba(161,145,182,0.09),0px 8.016px 18.438px 0px rgba(161,145,182,0.1)";

/** Figma 174:322 */
function BasicCard() {
  return (
    <div className="relative h-[589.854px] w-[318.284px] overflow-clip rounded-[15.835px] bg-white" style={{ boxShadow: softShadow }}>
      <p className="absolute top-[31.27px] left-[53.53px] -translate-x-1/2 font-poppins text-[19.002px] font-medium whitespace-nowrap text-black">Basic</p>
      <p className="absolute top-[72.56px] left-[128.23px] -translate-x-1/2 font-poppins text-[52.256px] font-semibold whitespace-nowrap text-black">
        <span className="font-normal">₦</span>35,000
      </p>
      <p className="absolute top-[147.4px] left-[136.72px] -translate-x-1/2 font-poppins text-[39.048px] whitespace-nowrap text-black">₦50,000</p>
      <div className="absolute top-[176.65px] left-[24.95px] h-[2.581px] w-[209.035px] rounded-[10.323px] bg-black" />
      <div className="absolute top-[216.22px] left-[12.9px] h-[158.282px] w-[287.316px] overflow-clip">
        <img alt="" className="absolute top-[63.45px] left-[9.05px] size-[15.835px]" src={A.imgGroup324} />
        <img alt="" className="absolute top-[128.45px] left-[9.05px] size-[15.835px]" src={A.imgGroup325} />
        <img alt="" className="absolute top-[19.89px] left-[9.47px] size-[15.835px]" src={A.imgEllipse135} />
        <img alt="" className="absolute top-[22.27px] left-[12.64px] size-[9.501px]" src={A.imgFluentEmojiHighContrastCheckMark} />
        <div className="absolute top-[18.45px] left-[36.05px] text-[14.101px] leading-[1.48] whitespace-pre text-black">
          <p>Unlock 5 Starter Quests </p>
          <p>{"​"}</p>
          <p>Standard Certificate upon completion</p>
          <p>500 XP Completion Bonus</p>
          <p>{"​"}</p>
          <p>Quiz Battles</p>
        </div>
      </div>
      <div className="absolute top-[29.55px] left-[233.12px] flex h-[32.689px] items-center justify-center rounded-[9.737px] bg-[#fe401c] p-[6.955px]">
        <p className="font-poppins text-[22.256px] font-semibold whitespace-pre text-white"> -30%</p>
      </div>
      <a
        href="#"
        className="absolute top-[500.46px] left-[24.95px] flex h-[55.497px] w-[264.005px] items-center justify-center rounded-[9.514px] border border-brand bg-brand/[0.03] text-[19.027px] leading-[1.48] font-bold text-plum transition-colors hover:bg-brand/10"
        style={{ boxShadow: "inset 0px 3.171px 3.171px 0px rgba(255,255,255,0.27)" }}
      >
        Start Career Mode
      </a>
    </div>
  );
}

const premiumRows = [
  { icon: A.imgGroup323, iconTop: 26.54, top: 21.8, text: "Lifetime Access to 9 courses", font: "font-poppins font-light", w: undefined },
  { icon: A.imgGroup326, iconTop: 58.77, top: 57.82, text: "Earn a certificate upon completion", font: "", w: 327.968 },
  { icon: A.imgGroup327, iconTop: 96.68, top: 89.1, text: "Tailored quizzes for practical learning", font: "", w: 281.522 },
  { icon: A.imgGroup328, iconTop: 154.51, top: 149.77, text: "1-1 hands-on mentorship access with tutors", font: "font-poppins font-light", w: 341.239 },
  { icon: A.imgGroup329, iconTop: 210.43, top: 200.95, text: "Save money 30% of your money when you pay", font: "font-poppins font-light", w: 318.49 },
  { icon: A.imgGroup330, iconTop: 265.41, top: 257.83, text: "Enjoy maximum flexible learning at your own pace", font: "font-poppins font-light", w: 327.021 },
  { icon: A.imgGroup331, iconTop: 327.02, top: 317.54, text: "AI tools and Personal branding templates", font: "font-poppins font-light", w: 318.49 },
];

/** Figma 174:344 + 174:394 banner */
function PremiumCard() {
  return (
    <div className="relative h-[706.175px] w-[424px]">
      <div
        className="absolute top-0 left-0 h-[706.175px] w-[423.705px] overflow-clip rounded-[18.958px] border-[4.408px] border-gold bg-white"
        style={{ boxShadow: "0px 39.811px 39.811px 0px rgba(161,145,182,0.02)" }}
      >
        <p className="absolute top-[94.79px] left-[106.97px] -translate-x-1/2 font-poppins text-[30.332px] font-medium whitespace-nowrap text-black">Premium</p>
        <div className="absolute top-[81.52px] left-[327.02px] flex h-[36.02px] items-center justify-center rounded-[10.729px] bg-[#fe401c] p-[7.664px]">
          <p className="font-poppins text-[24.524px] font-semibold whitespace-pre text-white"> -30%</p>
        </div>
        <p className="absolute top-[150.71px] left-[calc(50%-33.23px)] -translate-x-1/2 font-poppins text-[62.56px] font-semibold whitespace-pre text-black">
          <span className="font-normal">₦ </span>210,000
        </p>
        <div className="absolute top-[232.17px] left-[18.09px] h-[463.516px] w-[396.216px] overflow-clip">
          {premiumRows.map((r) => (
            <div key={r.text}>
              <img alt="" className="absolute left-[18.01px] size-[18.958px]" style={{ top: r.iconTop }} src={r.icon} />
              <p
                className={`absolute left-[48.34px] text-[18.958px] text-black ${r.font}`}
                style={{ top: r.top, width: r.w, whiteSpace: r.w ? undefined : "nowrap" }}
              >
                {r.text}
              </p>
            </div>
          ))}
          <a
            href="#"
            className="btn-effect absolute top-[385.79px] left-[calc(50%+2.84px)] flex h-[62.56px] w-[365.884px] -translate-x-1/2 items-center justify-center gap-[9.479px] rounded-[13.223px] bg-gold p-[9.479px] text-[18.958px] font-semibold text-plum drop-shadow-[0px_2.204px_1.102px_#f4d03e]  transition-[filter] hover:brightness-105"
          >
            <img src={A.imgFlowbiteFireSolid} alt="" className="size-[22.749px]" />
            Become a Legend
          </a>
        </div>
      </div>
      <div className="absolute top-0 left-0 flex h-[51px] w-[424px] items-center justify-center rounded-t-[17.205px] bg-gold">
        <p className="text-[27.527px] font-bold whitespace-nowrap text-plum">MOST POPULAR</p>
      </div>
    </div>
  );
}

const orgRows = [
  { icon: A.imgGroup332, iconTop: 24.52, top: 20.15, text: "Lifetime Access to 6 courses", left: 37.71, w: 252.293 },
  { icon: A.imgGroup333, iconTop: 48.51, top: 47.05, text: "Earn a certificate upon completion", left: 37.71, w: 252.293 },
  { icon: A.imgGroup334, iconTop: 78.32, top: 73.96, text: "Tailored quizzes for practical learning", left: 37.71, w: 269.742 },
  { icon: A.imgGroup335, iconTop: 104.49, top: 99.4, text: "AI powered training", left: 37.71, w: 151.23 },
  { icon: A.imgGroup336, iconTop: 135.03, top: 129.21, text: "Goal focused coaching & access to tutors", left: 36.99, w: 303.188 },
  { icon: A.imgGroup337, iconTop: 164.84, top: 161.2, text: "Enjoy maximum flexible learning at your own pace", left: 37.71, w: 294.463 },
  { icon: A.imgGroup338, iconTop: 215.01, top: 208.46, text: "Admin dashboard to track employee learning progress", left: 37.71, w: 268.288 },
  { icon: A.imgGroup339, iconTop: 260.09, top: 253.54, text: "Free personal branding resources, templates and toolkits", left: 37.71, w: 290.1 },
  { icon: A.imgGroup340, iconTop: 303.71, top: 297.17, text: "Dedicated customer success team and strategic implementation service", left: 37.71, w: 302.461 },
];

/** Figma 174:396 */
function OrgCard() {
  return (
    <div className="relative h-[622.874px] w-[375.167px] overflow-clip rounded-[14.541px] bg-white" style={{ boxShadow: orgShadow }}>
      <p className="absolute top-[31.54px] left-[87.95px] -translate-x-1/2 font-poppins text-[17.45px] font-medium whitespace-nowrap text-black">Organizations</p>
      <p className="absolute top-[70.68px] left-[42.36px] -translate-x-1/2 font-poppins text-[46.785px] font-medium text-black">₦</p>
      <p className="absolute top-[69.22px] left-[157.17px] -translate-x-1/2 font-poppins text-[47.987px] font-semibold text-black">300,000</p>
      <div className="absolute top-[125.86px] left-[17.64px] h-[360.738px] w-[352.721px] overflow-clip">
        {orgRows.map((r) => (
          <div key={r.text}>
            <img alt="" className="absolute left-[12.99px] size-[14.541px]" style={{ top: r.iconTop }} src={r.icon} />
            <p className="absolute font-poppins text-[14.541px] font-light text-black" style={{ top: r.top, left: r.left, width: r.w }}>
              {r.text}
            </p>
          </div>
        ))}
      </div>
      <div className="absolute top-[29.66px] left-[284.58px] flex h-[30.462px] items-center justify-center rounded-[9.074px] border-[0.802px] border-[#ff928a] bg-[#fe401c] p-[6.481px]">
        <p className="font-poppins text-[20.74px] font-semibold whitespace-pre text-white"> -30%</p>
      </div>
      <a
        href="#"
        className="absolute top-[528.27px] left-[55.47px] flex h-[51.717px] w-[246.025px] items-center justify-center rounded-[8.866px] border-[0.932px] border-brand bg-brand/[0.03] text-[17.732px] leading-[1.48] font-bold text-plum transition-colors hover:bg-brand/10"
        style={{ boxShadow: "inset 0px 2.955px 2.955px 0px rgba(255,255,255,0.27)" }}
      >
        Start Career Mode
      </a>
    </div>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="bg-[#faf8fd] pt-20 lg:pt-[53px]">
      <h2
        className="px-4 text-center text-[28px] leading-[1.25] font-semibold text-plum sm:text-[44.629px] sm:leading-[normal] lg:-translate-x-[2px]"
        data-reveal
      >
        Turn your story Into a Legacy-brand
        <br />
        pay once, life time access
      </h2>

      {/* Desktop: exact positions from frame 174:320 (y 316 → 1022), scaled to fit */}
      <div className="mt-[96px] hidden lg:block">
        <ScaledBox width={1340} height={720} className="mx-auto">
          <div className="absolute top-[25.33px] left-[35.05px]" data-reveal-item>
            <BasicCard />
          </div>
          <div className="absolute top-0 left-[381.91px]" data-reveal-item>
            <PremiumCard />
          </div>
          <div className="absolute top-[4.13px] left-[846.19px]" data-reveal-item>
            <OrgCard />
          </div>
        </ScaledBox>
      </div>

      {/* Mobile / tablet */}
      <div className="mx-auto mt-10 flex max-w-[424px] flex-col items-center gap-8 px-4 lg:hidden">
        <ScaledBox width={318} height={590}>
          <BasicCard />
        </ScaledBox>
        <ScaledBox width={424} height={706}>
          <PremiumCard />
        </ScaledBox>
        <ScaledBox width={375} height={623}>
          <OrgCard />
        </ScaledBox>
      </div>
    </section>
  );
}
