/* Original A1 Rank brand graphics (inline SVG, no image weight). */

export function DubaiVisual() {
  const bars = [
    [40, 150], [70, 110], [100, 170], [135, 90], [170, 130], [205, 100], [240, 160], [275, 120],
  ];
  return (
    <>
    <div className="absolute left-5 top-5 z-10 md:left-8 md:top-8">
      <p className="text-[0.65rem] tracking-[0.25em] text-white/60">A1 RANK</p>
      <p className="mt-1 text-4xl font-bold text-white md:text-6xl">Dubai<span className="text-a1-pink">.</span></p>
    </div>
    <svg viewBox="0 0 640 360" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="A1 Rank, based in Dubai, UAE">
      <defs>
        <linearGradient id="dv-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0b0b0d" />
          <stop offset="1" stopColor="#1a0d12" />
        </linearGradient>
        <linearGradient id="dv-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EF5245" />
          <stop offset="0.5" stopColor="#F04651" />
          <stop offset="1" stopColor="#EC2563" />
        </linearGradient>
        <radialGradient id="dv-glow" cx="0.78" cy="0.15" r="0.7">
          <stop offset="0" stopColor="#EC2563" stopOpacity="0.55" />
          <stop offset="1" stopColor="#EC2563" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="360" fill="url(#dv-bg)" />
      <rect width="640" height="360" fill="url(#dv-glow)" />
      {[60, 120, 180, 240, 300].map((y) => (
        <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#fff" strokeOpacity="0.05" />
      ))}
      {/* abstract Dubai skyline: tower, sail, blocks */}
      <g fill="url(#dv-g)" opacity="0.95">
        <path d="M392 330 L402 60 L408 20 L414 60 L424 330 Z" />
        <path d="M330 330 V210 L345 190 V330 Z" opacity="0.7" />
        <path d="M440 330 V170 h26 V330 Z" opacity="0.8" />
        <path d="M474 330 V230 h30 V330 Z" opacity="0.6" />
        <path d="M512 330 V140 c0 0 30 40 30 190 Z" opacity="0.75" />
        <path d="M550 330 V215 h28 V330 Z" opacity="0.55" />
        <path d="M586 330 V185 h40 V330 Z" opacity="0.7" />
      </g>
      <rect y="330" width="640" height="30" fill="#000" opacity="0.5" />
      {/* rising rank bars */}
      <g transform="translate(36 0)">
        {bars.map(([x, h], i) => (
          <rect key={x} x={x - 30} y={330 - h * 0.7 - i * 6} width="16" height={h * 0.7 + i * 6} rx="4" fill="#fff" opacity={0.1 + i * 0.03} />
        ))}
      </g>
    </svg>
    </>
  );
}

export function RankVisual() {
  const pts = "24,250 90,215 150,225 210,160 270,175 330,95 390,70";
  return (
    <>
    <div className="absolute left-5 top-5 z-10 md:left-7 md:top-7">
      <p className="text-5xl font-extrabold leading-none text-white md:text-7xl">#1</p>
      <p className="mt-2 text-[0.6rem] tracking-[0.2em] text-white/85 md:text-xs">GOOGLE · SOCIAL · AI SEARCH</p>
    </div>
    <svg viewBox="0 0 420 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Rising growth chart ranked number one">
      <defs>
        <linearGradient id="rk-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#EF5245" />
          <stop offset="0.5" stopColor="#F04651" />
          <stop offset="1" stopColor="#EC2563" />
        </linearGradient>
        <linearGradient id="rk-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="420" height="300" fill="url(#rk-g)" />
      <circle cx="360" cy="30" r="120" fill="#fff" opacity="0.08" />
      <circle cx="40" cy="300" r="90" fill="#000" opacity="0.1" />
      <polygon points={`24,300 ${pts} 390,300`} fill="url(#rk-fill)" />
      <polyline points={pts} fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="390" cy="70" r="9" fill="#fff" />
    </svg>
    </>
  );
}
