type BackdropScene = "converters" | "courtroom" | "study";

const sceneColors: Record<BackdropScene, { glow: string; stroke: string }> = {
  converters: { glow: "rgba(92, 55, 165, 0.16)", stroke: "#9a83d6" },
  courtroom: { glow: "rgba(142, 78, 22, 0.17)", stroke: "#c99a55" },
  study: { glow: "rgba(35, 105, 78, 0.16)", stroke: "#72b999" },
};

export function StudentWorkspaceBackdrop({ scene }: { scene: BackdropScene }) {
  const colors = sceneColors[scene];

  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none">
      {scene === "converters" && (
        <style>{`
          @keyframes converter-book-float {
            0%, 100% { transform: translateY(0); opacity: .68; }
            50% { transform: translateY(-10px); opacity: .92; }
          }
          @keyframes converter-arrow-flow {
            to { stroke-dashoffset: -34; }
          }
          @keyframes converter-ambient-glow {
            0%, 100% { opacity: .55; }
            50% { opacity: .95; }
          }
          @media (prefers-reduced-motion: reduce) {
            .converter-book-float, .converter-arrow-flow, .converter-ambient-glow { animation: none !important; }
          }
        `}</style>
      )}
      <div
        className={`absolute inset-0 ${scene === "converters" ? "converter-ambient-glow" : ""}`}
        style={{
          background: `radial-gradient(ellipse at 50% 5%, ${colors.glow}, transparent 55%), linear-gradient(180deg, rgba(8,8,11,0.15), rgba(8,8,11,0.55))`,
          ...(scene === "converters" ? { animation: "converter-ambient-glow 8s ease-in-out infinite" } : {}),
        }}
      />

      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={{ opacity: 0.2 }}
      >
        {scene === "converters" && (
          <g fill="none" stroke={colors.stroke} strokeWidth="2">
            <g className="converter-book-float" style={{ animation: "converter-book-float 7s ease-in-out infinite" }} opacity="0.72">
              <path d="M95 175h260v505H95zM115 198h220v460H115z" />
              <path d="M130 250h175M130 285h175M130 320h140M130 390h175M130 425h175M130 460h150M130 530h175M130 565h130" />
              <path d="M135 218h95M135 625h130" strokeWidth="5" />
            </g>
            <g className="converter-book-float" style={{ animation: "converter-book-float 8s ease-in-out -3s infinite" }} opacity="0.72">
              <path d="M1085 175h260v505h-260zM1105 198h220v460h-220z" />
              <path d="M1120 250h175M1120 285h175M1120 320h140M1120 390h175M1120 425h175M1120 460h150M1120 530h175M1120 565h130" />
              <path d="M1125 218h95M1125 625h130" strokeWidth="5" />
            </g>
            <path className="converter-arrow-flow" d="M500 390h410m-55-55 55 55-55 55M940 490H530m55 55-55-55 55-55" strokeDasharray="10 12" style={{ animation: "converter-arrow-flow 5s linear infinite" }} opacity="0.55" />
          </g>
        )}

        {scene === "courtroom" && (
          <g fill="none" stroke={colors.stroke} strokeWidth="3" opacity="0.62">
            <path d="m310 330 410-190 410 190H310zM360 342h720M390 740h660M350 780h740" />
            <path d="M405 355v345M535 355v345M665 355v345M795 355v345M925 355v345M1035 355v345" />
            <path d="M385 700h670v-95H385zM465 585h510v-72H465zM550 480h340v-72H550z" />
            <path d="M700 408v-58m-28 0h56m-42-12a14 14 0 1 0 28 0 14 14 0 1 0-28 0" />
          </g>
        )}

        {scene === "study" && (
          <g stroke={colors.stroke} strokeWidth="2" opacity="0.7">
            <path d="M0 390h1440v18H0zM0 790h1440v22H0z" fill="#38281c" />
            <g fill="#1c382f">
              <path d="M55 145h70v245H55zM135 180h55v210h-55zM200 125h78v265h-78zM288 168h60v222h-60zM358 142h82v248h-82z" />
              <path d="M480 175h68v215h-68zM558 130h85v260h-85zM653 160h60v230h-60zM723 145h78v245h-78zM811 180h64v210h-64z" />
              <path d="M920 135h76v255h-76zM1006 170h58v220h-58zM1074 145h84v245h-84zM1168 185h60v205h-60zM1238 130h82v260h-82zM1330 168h65v222h-65z" />
            </g>
            <g fill="#39232d">
              <path d="M40 565h74v225H40zM124 530h60v260h-60zM194 570h88v220h-88zM292 540h63v250h-63zM365 555h82v235h-82z" />
              <path d="M475 545h70v245h-70zM555 570h84v220h-84zM649 535h61v255h-61zM720 560h78v230h-78zM808 540h68v250h-68z" />
              <path d="M910 560h80v230h-80zM1000 535h62v255h-62zM1072 570h86v220h-86zM1168 545h66v245h-66zM1244 560h82v230h-82zM1336 535h66v255h-66z" />
            </g>
            <path d="M82 178v175m132-204v204m185-187v187m201-194v194m205-185v185m206-215v215m186-195v195M72 594v168m130-202v202m203-184v184m192-205v205m205-185v185m204-211v211m201-189v189" fill="none" opacity="0.55" />
          </g>
        )}
      </svg>
    </div>
  );
}
