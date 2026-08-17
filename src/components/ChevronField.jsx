// Decorative glowing chevron-arrow pattern used behind the hero section,
// visually inspired by the reference site's navy hero background.
const ChevronField = ({ side = 'left', className = '' }) => {
  const count = 9;
  const chevrons = Array.from({ length: count });

  return (
    <svg
      viewBox="0 0 420 800"
      className={`pointer-events-none select-none ${className}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`chevronGlow-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5aa9ff" stopOpacity="0" />
          <stop offset="55%" stopColor="#5aa9ff" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#8ec5ff" stopOpacity="0.95" />
        </linearGradient>
      </defs>
      <g stroke={`url(#chevronGlow-${side})`} strokeWidth="3" fill="none" strokeLinecap="round">
        {chevrons.map((_, i) => {
          const gap = i * 34;
          const tipX = side === 'left' ? 40 + gap : 380 - gap;
          const baseXOuter = side === 'left' ? tipX - 130 : tipX + 130;
          const opacity = 1 - i * 0.09;
          return (
            <path
              key={i}
              d={`M ${baseXOuter} 40 L ${tipX} 400 L ${baseXOuter} 760`}
              opacity={Math.max(opacity, 0.08)}
            />
          );
        })}
      </g>
    </svg>
  );
};

export default ChevronField;
