import * as A from "@/lib/assets";
import { ScaledBox } from "./scaled-box";

const inner = "inset 0px 3.728px 3.728px 0px rgba(255,255,255,0.27)";

/** Figma 174:56 — the tilted "My Profile" card with coins, bolt and Level Up tag. Kept as the exact composition, scaled to fit. */
export function ProfileCard() {
  return (
    <ScaledBox width={549} height={617}>
      <div className="absolute inset-0 overflow-clip">
        {/* card, rotated 5.77deg */}
        <div className="absolute top-[59.13px] left-[92.66px] flex h-[499.52px] w-[369.222px] items-center justify-center" data-float="card">
          <div className="flex-none rotate-[5.77deg]">
            <div className="relative h-[469.346px] w-[323.656px] drop-shadow-[0px_1.864px_0.932px_#7851a9]">
              <div className="pointer-events-none absolute top-0 left-0 h-[467.357px] w-[323.656px] rounded-[5.241px] bg-[rgba(250,248,252,0.2)]" style={{ boxShadow: inner }} />

              {/* avatar ring + level badge */}
              <div className="absolute top-[88.23px] left-[57.66px] h-[232.805px] w-[219.111px] overflow-clip">
                <div className="absolute top-[31.19px] left-[59.72px] h-[184.114px] w-[136.765px]">
                  <div className="absolute inset-[0_0_0_2.8%]">
                    <img alt="" className="block size-full max-w-none" src={A.imgEllipse137} />
                  </div>
                </div>
                <div className="absolute top-[31.19px] left-[12.55px] flex size-[184.114px] items-center justify-center">
                  <div className="flex-none rotate-180 -scale-y-100">
                    <div className="relative size-[184.114px]">
                      <div className="absolute inset-[0_0_0_11.53%]">
                        <img alt="" className="block size-full max-w-none" src={A.imgEllipse138} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-[31.19px] left-[139.99px] flex h-[44.985px] w-[61.217px] items-center justify-center">
                  <div className="flex-none rotate-[-12.72deg]">
                    <div className="relative h-[33.665px] w-[55.158px]">
                      <div className="absolute inset-[-3.16%_-11.6%_-68.29%_-9.83%]">
                        <img alt="" className="block size-full max-w-none" src={A.imgVector1} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute top-[45.61px] left-[156.71px] flex h-[15.988px] w-[31.466px] items-center justify-center">
                  <p className="flex-none rotate-[-1.84deg] text-[12.108px] font-bold whitespace-nowrap text-plum">LVL 5</p>
                </div>
                <div className="absolute top-[53.64px] left-[24.73px] h-[179.169px] w-[159.705px]">
                  <div
                    className="pointer-events-none absolute top-[4.74px] left-[15.52px] h-[136.498px] w-[128.658px]"
                    style={{
                      maskImage: `url("${A.imgGeminiGeneratedImageNnxvqlnnxvqlnnxv1}")`,
                      WebkitMaskImage: `url("${A.imgGeminiGeneratedImageNnxvqlnnxvqlnnxv1}")`,
                      maskMode: "alpha",
                      maskRepeat: "no-repeat",
                      WebkitMaskRepeat: "no-repeat",
                      maskPosition: "-4.522px -5.174px",
                      WebkitMaskPosition: "-4.522px -5.174px",
                      maskSize: "154.729px 154.728px",
                      WebkitMaskSize: "154.729px 154.728px",
                    }}
                  >
                    <img alt="Learner portrait" className="absolute inset-0 size-full max-w-none object-bottom" src={A.imgGeminiGeneratedImageNnxvqlnnxvqlnnxv2} />
                  </div>
                </div>
              </div>

              {/* streak / xp */}
              <div className="absolute top-[355.54px] left-1/2 flex w-[230.184px] -translate-x-1/2 items-center justify-center gap-[106.575px] text-plum">
                <div className="flex w-[62.897px] flex-col items-center gap-[13.977px]">
                  <div className="relative size-[29.701px]">
                    <div className="absolute inset-[0_0_-1.31%_0]">
                      <img alt="" className="block size-full max-w-none" src={A.imgFire} />
                    </div>
                  </div>
                  <div className="flex w-full flex-col items-center gap-[6.989px]">
                    <p className="w-full text-[20.696px] font-medium">Streak</p>
                    <p className="w-full text-center text-[13.977px]">12 Days</p>
                  </div>
                </div>
                <div className="flex w-[62.897px] flex-col items-center gap-[13.977px]">
                  <img alt="" className="size-[31.885px]" src={A.imgStar} />
                  <div className="flex w-full flex-col items-center gap-[6.989px] text-center">
                    <p className="w-full text-[20.696px] font-medium">XP</p>
                    <p className="w-full text-[13.977px]">1,450</p>
                  </div>
                </div>
              </div>

              {/* dividers */}
              <div className="absolute top-[66.83px] left-0 h-0 w-[323.656px]">
                <div className="absolute inset-[-0.44px_-0.13%]">
                  <img alt="" className="block size-full max-w-none" src={A.imgVector3} />
                </div>
              </div>
              <p className="absolute top-[24.02px] left-[108.32px] text-[21.964px] font-semibold tracking-[0.4393px] whitespace-nowrap text-plum">
                My Profile
              </p>
              <div className="absolute top-[334.58px] left-[23.15px] h-0 w-[280.851px]">
                <div className="absolute inset-[-0.44px_-0.16%]">
                  <img alt="" className="block size-full max-w-none" src={A.imgVector4} />
                </div>
              </div>
              <div className="absolute top-[363.84px] left-[161.61px] flex h-[83.425px] w-0 items-center justify-center">
                <div className="flex-none rotate-90">
                  <div className="relative h-0 w-[83.425px]">
                    <div className="absolute inset-[-0.44px_-0.52%]">
                      <img alt="" className="block size-full max-w-none" src={A.imgVector5} />
                    </div>
                  </div>
                </div>
              </div>

              {/* coin, bottom right */}
              <div className="absolute top-[314.13px] left-[283.39px] flex h-[83.711px] w-[82.059px] items-center justify-center" data-float="coin-b">
                <div className="flex-none rotate-[25.16deg]">
                  <div className="pointer-events-none relative h-[64.028px] w-[60.586px] blur-[1.864px]">
                    <div className="absolute inset-0 overflow-hidden">
                      <img alt="" className="absolute top-[-60.3%] left-[-13.64%] h-[224.9%] w-[129.55%] max-w-none" src={A.imgWhisk047B20516E1D400B6044C5B70F235A6Fdr2} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* coin, top left */}
        <div className="absolute top-[122.1px] left-[78.3px] flex h-[85.822px] w-[84.581px] items-center justify-center" data-float="coin-a">
          <div className="flex-none rotate-[-30.22deg]">
            <div className="relative h-[64.028px] w-[60.586px] blur-[1.864px]">
              <div className="pointer-events-none absolute inset-0 overflow-hidden">
                <img alt="" className="absolute top-[-60.3%] left-[-13.64%] h-[224.9%] w-[129.55%] max-w-none" src={A.imgWhisk047B20516E1D400B6044C5B70F235A6Fdr2} />
              </div>
            </div>
          </div>
        </div>

        {/* lightning bolt */}
        <div className="absolute top-[159.39px] left-[463.25px] h-[96.021px] w-[77.35px]" data-float="bolt">
          <img alt="" className="pointer-events-none absolute inset-0 size-full max-w-none object-cover" src={A.imgGeminiGeneratedImageTzs2Yutzs2Yutzs21} />
        </div>

        {/* Level Up tag */}
        <div className="absolute top-[321.15px] left-[37.06px] flex h-[69.551px] w-[117.044px] items-center justify-center">
          <div className="flex-none rotate-[-7.29deg]">
            <div className="relative h-[55.945px] w-[110.844px]">
              <div className="absolute inset-[0_-0.26%_-4.61%_-0.26%]">
                <img alt="" className="block size-full max-w-none" src={A.imgLevelUp} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute top-[332.44px] left-[55.32px] flex h-[29.605px] w-[73.049px] items-center justify-center">
          <p className="flex-none rotate-[-7.09deg] text-[17.227px] font-semibold tracking-[0.3445px] whitespace-nowrap text-plum">Level Up</p>
        </div>
      </div>
    </ScaledBox>
  );
}
