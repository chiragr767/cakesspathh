export default function Seal() {
  return (
    <div
      className="w-24 h-24 rounded-full bg-caramelDark shadow-[0_8px_20px_rgba(140,90,43,0.3)] flex items-center justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" width="88" height="88">
        <circle cx="60" cy="60" r="56" fill="none" stroke="#F8F1E4" strokeWidth="1.2" opacity="0.9" />
        <circle cx="60" cy="60" r="49" fill="none" stroke="#F8F1E4" strokeWidth="0.6" opacity="0.6" />
        <path id="sealPath" d="M 60,60 m -37,0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
        <text fill="#F8F1E4" fontSize="9.4" letterSpacing="2.5">
          <textPath href="#sealPath" startOffset="2%" className="seal-text">
            WEEKEND BATCH · LIMITED QUANTITIES ·
          </textPath>
        </text>
        <text
          x="60"
          y="65"
          textAnchor="middle"
          fill="#F8F1E4"
          fontSize="14"
          fontFamily="var(--font-fraunces), serif"
          fontStyle="italic"
        >
          Davangere
        </text>
      </svg>
    </div>
  );
}
