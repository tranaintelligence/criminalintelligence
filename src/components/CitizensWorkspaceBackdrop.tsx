export function CitizensWorkspaceBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_10%,rgba(56,189,248,0.11),transparent_44%),radial-gradient(ellipse_at_8%_88%,rgba(139,92,246,0.09),transparent_42%)]" />
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ opacity: 0.2 }}
      >
        <g fill="none" stroke="#9ab9d0" strokeWidth="2">
          {/* Civic courthouse and entrance kept faintly behind dashboard content. */}
          <path d="m875 390 245-120 245 120H875zm24 16h442M925 422v270m83-270v270m84-270v270m83-270v270m83-270v270m83-270v270M906 692h393m-421 28h449" />
          <path d="m230 675 165-80 165 80H230zm16 15h298M276 706v130m72-130v130m72-130v130m72-130v130m-216 0h288" opacity="0.72" />
          {/* Open book mark suggests practical, accessible legal guidance. */}
          <path d="M430 775c72-25 143-24 214 3v92c-71-26-142-27-214-4zm214 3c72-27 143-28 214-3v91c-72-23-143-22-214 4zm0 0v91" opacity="0.62" />
          <path d="M459 800c49-13 99-12 151 3m-151 25c49-13 99-12 151 3m93-28c51-15 101-16 151-3m-151 28c51-15 101-16 151-3" opacity="0.45" />
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#08090d]/30" />
    </div>
  );
}
