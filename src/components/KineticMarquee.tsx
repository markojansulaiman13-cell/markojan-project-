import Image from "next/image";

interface KineticMarqueeProps {
  variant: "lime" | "closing";
}

export function KineticMarquee({ variant }: KineticMarqueeProps) {
  if (variant === "lime") {
    const items = [0, 1, 2, 3];
    return (
      <section
        aria-label="MARKOJAN PROJECT Kinetic Marquee"
        className="marquee-pause-hover relative z-10 w-full overflow-hidden bg-[#B8FF00] py-6 select-none md:py-9"
      >
        <div className="animate-marquee-fast items-center">
          {[0, 1].map((loop) => (
            <div
              key={loop}
              className="flex shrink-0 items-center gap-7 pr-7 md:gap-14 md:pr-14"
              aria-hidden={loop === 1}
            >
              {items.map((i) => (
                <div
                  key={`${loop}-${i}`}
                  className="flex shrink-0 items-center gap-7 md:gap-14"
                >
                  <span className="text-[44px] font-black leading-none tracking-[-0.025em] text-[#0044CC] md:text-[104px]">
                    ONE MIND
                  </span>
                  <Image
                    src="/media/logo-navy.png"
                    alt=""
                    width={78}
                    height={48}
                    className="h-[26px] w-auto object-contain md:h-[48px]"
                  />
                  <span className="text-[44px] font-black leading-none tracking-[-0.025em] text-[#0044CC] md:text-[104px]">
                    ENDLESS IDEAS
                  </span>
                  <Image
                    src="/media/logo-navy.png"
                    alt=""
                    width={78}
                    height={48}
                    className="h-[26px] w-auto object-contain md:h-[48px]"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Start a project banner"
      className="marquee-pause-hover relative z-10 w-full overflow-hidden bg-[#0044CC] py-6 select-none md:py-9"
    >
      <div className="animate-marquee-slow items-center">
        {[0, 1].map((loop) => (
          <div
            key={loop}
            className="flex shrink-0 items-center gap-8 pr-8 md:gap-11 md:pr-11"
            aria-hidden={loop === 1}
          >
            {[0, 1, 2].map((i) => (
              <div
                key={`${loop}-${i}`}
                className="flex shrink-0 items-center gap-8 md:gap-11"
              >
                <span className="text-[28px] font-black leading-none tracking-[-0.02em] text-[#B8FF00] md:text-[60px]">
                  START A PROJECT
                </span>
                <Image
                  src="/media/logo-lime.png"
                  alt=""
                  width={52}
                  height={32}
                  className="h-[20px] w-auto object-contain md:h-[32px]"
                />
                <span className="text-[28px] font-black leading-none tracking-[-0.02em] text-[#B8FF00] md:text-[60px]">
                  MARKOJAN PROJECT
                </span>
                <Image
                  src="/media/logo-lime.png"
                  alt=""
                  width={52}
                  height={32}
                  className="h-[20px] w-auto object-contain md:h-[32px]"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
