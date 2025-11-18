export default function LogoMark({ variant = "primary" }) {
  const gradientId = variant === "primary" ? "rougeNoireGradient" : "rougeNoireAltGradient";
  const gradientStops =
    variant === "primary"
      ? [
          { offset: "0%", color: "#ff4458" },
          { offset: "50%", color: "#c91a3a" },
          { offset: "100%", color: "#06050b" }
        ]
      : [
          { offset: "0%", color: "#f7dede" },
          { offset: "60%", color: "#ff4458" },
          { offset: "100%", color: "#221420" }
        ];

  return (
    <svg
      viewBox="0 0 360 420"
      role="img"
      aria-labelledby="logoTitle logoDesc"
      className="logo-mark"
    >
      <title id="logoTitle">Rouge &amp; Noire emblem</title>
      <desc id="logoDesc">
        Stylized crest combining the letters R and N with dual color accents.
      </desc>
      <defs>
        <linearGradient id={gradientId} x1="0%" x2="100%" y1="0%" y2="100%">
          {gradientStops.map((stop) => (
            <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} />
          ))}
        </linearGradient>
        <linearGradient id="outlineGradient" x1="0%" x2="100%" y1="0%" y2="100%">
          <stop offset="0%" stopColor="#ff8090" />
          <stop offset="100%" stopColor="#2c1a35" />
        </linearGradient>
      </defs>
      <g filter="url(#shadowSoft)">
        <path
          d="M180 10c-68 0-123 55-123 123v52c0 78 45 150 123 200 78-50 123-122 123-200v-52C303 65 248 10 180 10z"
          fill={`url(#${gradientId})`}
          stroke="url(#outlineGradient)"
          strokeWidth="12"
          strokeLinejoin="round"
        />
        <path
          d="M124 122v118c0 32 24 58 54 58s54-26 54-58V122h-36v118c0 13-8 22-18 22s-18-9-18-22V122h-36z"
          fill="#fff8f8"
        />
        <path
          d="M120 90c18-24 38-38 60-38s42 14 60 38l-24 18c-10-14-22-22-36-22s-26 8-36 22z"
          fill="#fff0f0"
          opacity="0.9"
        />
        <path
          d="M96 172l30 22c20-28 54-28 74 0l30-22c-34-48-100-48-134 0z"
          fill="#ffadb9"
          opacity="0.85"
        />
      </g>
      <defs>
        <filter id="shadowSoft">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="rgba(0,0,0,0.28)" />
        </filter>
      </defs>
    </svg>
  );
}
