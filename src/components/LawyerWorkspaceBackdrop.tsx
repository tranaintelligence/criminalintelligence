const sectionAccents: Record<string, string> = {
  overview: "#8ac5a6",
  cases: "#c5a269",
  referrals: "#83bfa8",
  inbox: "#8ba9c1",
  queries: "#83bdb5",
  drafter: "#c6ab73",
  citations: "#a99acb",
  research: "#a99acb",
  library: "#c5a269",
  documents: "#91a7bc",
  network: "#86bbb8",
  profile: "#b3949f",
};

export function LawyerWorkspaceBackdrop({ section }: { section: string }) {
  const accent = sectionAccents[section] || sectionAccents.overview;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at 82% 8%, ${accent}24, transparent 42%), radial-gradient(ellipse at 8% 92%, ${accent}16, transparent 38%), linear-gradient(155deg, rgba(8,10,12,.02), rgba(4,5,7,.24))`,
        }}
      />
      <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" style={{ opacity: 0.25 }}>
        <g fill="none" stroke={accent} strokeWidth="2">
          {/* Quiet courthouse silhouette in the far background. */}
          <path d="m1015 340 205-104 205 104h-410zM1038 354h364M1055 680h330M1034 704h372" />
          <path d="M1072 366v300m75-300v300m75-300v300m75-300v300m75-300v300" />
          <path d="M1055 666h330v-34h-330z" />
          {/* Open legal volume and file folios at the lower left. */}
          <path d="M65 700c92-30 173-28 253 6v119c-80-28-161-29-253-2zM318 706c78-34 160-36 253-6v123c-93-27-174-26-253 2zM318 706v123" />
          <path d="M92 733c64-17 126-15 188 5m-188 28c64-17 126-15 188 5m-188 28c64-17 126-15 188 5M355 739c65-19 127-20 188-6m-188 34c65-19 127-20 188-6m-188 34c65-19 127-20 188-6" opacity=".65" />
          <path d="M76 665h236v-20H76zM326 665h230v-20H326z" />
          {/* Small scales mark above the book, kept away from content. */}
          <g transform="translate(692 180)" opacity=".5">
            <path d="M28 0v84m-28 0h56M28 14 0 33m28-19 28 19M7 34l-9 26h25L14 34m32 0-9 26h25l-9-26M17 84h22v8H17z" />
            <circle cx="28" cy="8" r="4" />
          </g>
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#07080a]/18" />
    </div>
  );
}
