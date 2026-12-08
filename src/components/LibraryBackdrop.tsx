/** Subtle bookshelf texture reused by legal reference and public information pages. */
export function LibraryBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_28%_0%,rgba(188,135,55,.16),transparent_42%),radial-gradient(ellipse_at_90%_55%,rgba(79,47,93,.12),transparent_48%)]" />
      <svg className="absolute inset-0 h-full w-full opacity-[.18]" aria-hidden="true">
        <defs>
          <pattern id="trana-library-shelves" width="760" height="360" patternUnits="userSpaceOnUse">
            <rect width="760" height="360" fill="#100b08" />
            <g opacity=".8">
              <rect x="18" y="18" width="42" height="140" rx="2" fill="#4a1820"/><rect x="65" y="10" width="48" height="148" rx="2" fill="#17263b"/><rect x="117" y="26" width="38" height="132" rx="2" fill="#183325"/><rect x="160" y="15" width="52" height="143" rx="2" fill="#392414"/><rect x="217" y="20" width="41" height="138" rx="2" fill="#38203d"/><rect x="264" y="12" width="48" height="146" rx="2" fill="#4a1820"/><rect x="316" y="25" width="40" height="133" rx="2" fill="#17263b"/><rect x="361" y="10" width="54" height="148" rx="2" fill="#183325"/><rect x="420" y="20" width="42" height="138" rx="2" fill="#392414"/><rect x="467" y="14" width="50" height="144" rx="2" fill="#4a1820"/><rect x="522" y="22" width="40" height="136" rx="2" fill="#17263b"/><rect x="567" y="11" width="48" height="147" rx="2" fill="#183325"/><rect x="620" y="20" width="52" height="138" rx="2" fill="#392414"/><rect x="677" y="13" width="64" height="145" rx="2" fill="#38203d"/>
            </g>
            <g fill="#d4af37" opacity=".55"><path d="M20 32h38v3H20zm0 104h38v3H20zm47-112h44v3H67zm250 0h37v3h-37z"/></g>
            <rect y="158" width="760" height="15" fill="#352216"/><rect y="158" width="760" height="2" fill="#b08a3e" opacity=".55"/>
            <g opacity=".75"><rect x="24" y="190" width="46" height="150" rx="2" fill="#17263b"/><rect x="74" y="182" width="40" height="158" rx="2" fill="#4a1820"/><rect x="118" y="195" width="52" height="145" rx="2" fill="#392414"/><rect x="174" y="187" width="38" height="153" rx="2" fill="#183325"/><rect x="216" y="192" width="48" height="148" rx="2" fill="#38203d"/><rect x="268" y="181" width="43" height="159" rx="2" fill="#4a1820"/><rect x="315" y="190" width="52" height="150" rx="2" fill="#17263b"/><rect x="371" y="196" width="39" height="144" rx="2" fill="#183325"/><rect x="414" y="185" width="47" height="155" rx="2" fill="#392414"/><rect x="465" y="191" width="53" height="149" rx="2" fill="#4a1820"/><rect x="522" y="183" width="41" height="157" rx="2" fill="#17263b"/><rect x="567" y="195" width="49" height="145" rx="2" fill="#183325"/><rect x="620" y="187" width="43" height="153" rx="2" fill="#38203d"/><rect x="667" y="191" width="74" height="149" rx="2" fill="#392414"/></g>
            <rect y="340" width="760" height="16" fill="#352216"/><rect y="340" width="760" height="2" fill="#b08a3e" opacity=".55"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#trana-library-shelves)" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-[#090807]/45 via-[#090807]/60 to-[#090807]/80" />
    </div>
  );
}
