/*
 * Original placeholder compositions, shown until real screenshots exist.
 * They are abstract: no invented content, no logos, no copy.
 *
 *   kind    "apex" (business site with a quote form skeleton)
 *           "portfolio" (headline bars over a row of cards)
 *           "nail" (neutral stacked bands; no gallery or booking hints)
 *   format  "desktop" (16:10) | "phone" (780:1688)
 *
 * All sizes use container-query units (cqw), so each composition scales
 * with its box. The wrapper that renders this supplies role="img" and an
 * honest aria-label.
 */

function ApexDesktop() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-paper [container-type:inline-size]">
      <div className="absolute inset-x-0 top-0 flex h-[11%] items-center justify-between border-b border-ink/10 px-[4cqw]">
        <span className="h-[2.4cqw] w-[10cqw] bg-ink" />
        <span className="flex gap-[2.4cqw]">
          <span className="h-[0.7cqw] w-[5cqw] bg-ink/25" />
          <span className="h-[0.7cqw] w-[5cqw] bg-ink/25" />
          <span className="h-[0.7cqw] w-[5cqw] bg-ink/25" />
        </span>
      </div>

      <div className="absolute top-[26%] left-[4cqw] flex w-[44cqw] flex-col gap-[1.6cqw]">
        <span className="h-[4.6cqw] bg-ink" />
        <span className="h-[4.6cqw] w-[78%] bg-ink" />
        <span className="mt-[1.4cqw] h-[0.9cqw] w-[88%] bg-ink/20" />
        <span className="h-[0.9cqw] w-[66%] bg-ink/20" />
        <span className="mt-[2cqw] h-[3.4cqw] w-[30%] bg-accent" />
      </div>

      <div className="absolute top-[22%] right-[4cqw] flex w-[34cqw] flex-col gap-[1.8cqw] border border-ink/15 bg-white p-[2.6cqw]">
        <span className="h-[0.8cqw] w-[30%] bg-ink/30" />
        <span className="h-[3cqw] border border-ink/20" />
        <span className="h-[0.8cqw] w-[24%] bg-ink/30" />
        <span className="h-[3cqw] border border-ink/20" />
        <span className="h-[0.8cqw] w-[36%] bg-ink/30" />
        <span className="h-[7cqw] border border-ink/20" />
        <span className="mt-[0.6cqw] h-[3.4cqw] w-[44%] bg-accent" />
      </div>

      <div className="absolute bottom-[6%] left-[4cqw] flex w-[44cqw] gap-[2cqw]">
        <span className="h-[7cqw] flex-1 border border-ink/15 bg-white" />
        <span className="h-[7cqw] flex-1 border border-ink/15 bg-white" />
        <span className="h-[7cqw] flex-1 border border-ink/15 bg-white" />
      </div>
    </div>
  );
}

function ApexPhone() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-paper [container-type:inline-size]">
      <div className="flex h-[7%] shrink-0 items-center justify-between border-b border-ink/10 px-[8cqw]">
        <span className="h-[5cqw] w-[22cqw] bg-ink" />
        <span className="h-[1.6cqw] w-[10cqw] bg-ink/30" />
      </div>

      <div className="flex flex-col gap-[3.5cqw] px-[8cqw] pt-[12cqw]">
        <span className="h-[9cqw] bg-ink" />
        <span className="h-[9cqw] w-[72%] bg-ink" />
        <span className="mt-[2cqw] h-[2cqw] w-[90%] bg-ink/20" />
        <span className="h-[2cqw] w-[70%] bg-ink/20" />
      </div>

      <div className="mx-[8cqw] mt-[12cqw] flex flex-col gap-[4cqw] border border-ink/15 bg-white p-[6cqw]">
        <span className="h-[2cqw] w-[30%] bg-ink/30" />
        <span className="h-[9cqw] border border-ink/20" />
        <span className="h-[2cqw] w-[26%] bg-ink/30" />
        <span className="h-[9cqw] border border-ink/20" />
        <span className="h-[2cqw] w-[38%] bg-ink/30" />
        <span className="h-[20cqw] border border-ink/20" />
        <span className="h-[10cqw] w-[50%] bg-accent" />
      </div>
    </div>
  );
}

function PortfolioDesktop() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-paper [container-type:inline-size]">
      <div className="absolute inset-x-0 top-0 flex h-[11%] items-center justify-between border-b border-ink/10 px-[4cqw]">
        <span className="h-[2.2cqw] w-[9cqw] bg-ink" />
        <span className="flex gap-[2.4cqw]">
          <span className="h-[0.7cqw] w-[5cqw] bg-ink/25" />
          <span className="h-[0.7cqw] w-[5cqw] bg-ink/25" />
        </span>
      </div>
      <div className="absolute top-[24%] left-[4cqw] flex w-[56cqw] flex-col gap-[1.6cqw]">
        <span className="h-[5.4cqw] bg-ink" />
        <span className="h-[5.4cqw] w-[64%] bg-ink" />
        <span className="mt-[1.6cqw] h-[0.9cqw] w-[60%] bg-ink/20" />
      </div>
      <div className="absolute right-[4cqw] bottom-[8%] left-[4cqw] flex gap-[2cqw]">
        <span className="h-[12cqw] flex-1 border border-ink/15 bg-white" />
        <span className="h-[12cqw] flex-1 border border-ink/15 bg-sand-tint" />
        <span className="h-[12cqw] flex-1 border border-ink/15 bg-white" />
      </div>
    </div>
  );
}

function PortfolioPhone() {
  return (
    <div className="relative flex h-full w-full flex-col overflow-hidden bg-paper [container-type:inline-size]">
      <div className="flex h-[7%] shrink-0 items-center justify-between border-b border-ink/10 px-[8cqw]">
        <span className="h-[4.4cqw] w-[20cqw] bg-ink" />
        <span className="h-[1.6cqw] w-[10cqw] bg-ink/30" />
      </div>
      <div className="flex flex-col gap-[3.5cqw] px-[8cqw] pt-[12cqw]">
        <span className="h-[10cqw] bg-ink" />
        <span className="h-[10cqw] w-[66%] bg-ink" />
        <span className="mt-[2cqw] h-[2cqw] w-[80%] bg-ink/20" />
      </div>
      <div className="mx-[8cqw] mt-[14cqw] flex flex-col gap-[4cqw]">
        <span className="h-[26cqw] border border-ink/15 bg-white" />
        <span className="h-[26cqw] border border-ink/15 bg-sand-tint" />
      </div>
    </div>
  );
}
function NailDesktop() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden [container-type:inline-size]">
      <div className="flex h-[16%] items-center justify-between border-b border-ink/10 bg-white px-[4cqw]">
        <span className="h-[2.2cqw] w-[9cqw] bg-ink" />
        <span className="h-[0.7cqw] w-[16cqw] bg-ink/25" />
      </div>
      <div className="flex h-[36%] flex-col justify-center gap-[1.6cqw] border-b border-ink/10 bg-sand-tint px-[4cqw]">
        <span className="h-[4cqw] w-[36cqw] bg-ink" />
        <span className="h-[0.9cqw] w-[24cqw] bg-sage" />
      </div>
      <div className="flex h-[14%] items-center gap-[2cqw] border-b border-ink/10 bg-white px-[4cqw]">
        <span className="h-[0.8cqw] w-[14cqw] bg-ink/25" />
        <span className="h-[0.8cqw] w-[10cqw] bg-ink/25" />
        <span className="h-[0.8cqw] w-[12cqw] bg-ink/25" />
      </div>
      <div className="h-[18%] border-b border-ink/10 bg-paper" />
      <div className="h-[16%] bg-sand-tint/50" />
    </div>
  );
}

function NailPhone() {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden [container-type:inline-size]">
      <div className="flex h-[7%] shrink-0 items-center justify-between border-b border-ink/10 bg-white px-[8cqw]">
        <span className="h-[4.4cqw] w-[20cqw] bg-ink" />
        <span className="h-[1.6cqw] w-[10cqw] bg-ink/30" />
      </div>
      <div className="flex h-[28%] flex-col justify-center gap-[3.5cqw] border-b border-ink/10 bg-sand-tint px-[8cqw]">
        <span className="h-[8cqw] w-[70%] bg-ink" />
        <span className="h-[2cqw] w-[50%] bg-sage" />
      </div>
      <div className="flex h-[12%] items-center gap-[4cqw] border-b border-ink/10 bg-white px-[8cqw]">
        <span className="h-[1.8cqw] w-[22cqw] bg-ink/25" />
        <span className="h-[1.8cqw] w-[16cqw] bg-ink/25" />
      </div>
      <div className="h-[24%] border-b border-ink/10 bg-paper" />
      <div className="h-[29%] bg-sand-tint/50" />
    </div>
  );
}

const visuals = {
  portfolio: { desktop: PortfolioDesktop, phone: PortfolioPhone },
  apex: { desktop: ApexDesktop, phone: ApexPhone },
  nail: { desktop: NailDesktop, phone: NailPhone },
};

export default function ProjectVisual({ kind = "apex", format = "desktop" }) {
  const Composition = visuals[kind]?.[format] ?? ApexDesktop;
  return <Composition />;
}
