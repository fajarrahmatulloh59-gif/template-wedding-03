import React from 'react';

// Elegant Olive/Eucalyptus Branch Divider
export const BotanicalDivider: React.FC<{ className?: string; color?: string }> = ({
  className = "w-48 h-8 mx-auto my-4 text-[#7D9080]",
  color = "currentColor"
}) => (
  <svg
    viewBox="0 0 240 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 20 C60 19, 100 21, 120 20 C140 19, 180 21, 230 20"
      stroke={color}
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeOpacity="0.6"
    />
    {/* Left Leaves */}
    <path
      d="M50 19.5 C42 12, 34 16, 38 21 C42 22, 48 21, 50 19.5Z"
      fill={color}
      fillOpacity="0.35"
      stroke={color}
      strokeWidth="0.8"
    />
    <path
      d="M75 20 C70 28, 62 26, 64 20.5 C68 18, 73 19, 75 20Z"
      fill={color}
      fillOpacity="0.3"
      stroke={color}
      strokeWidth="0.8"
    />
    <path
      d="M95 19.8 C90 13, 82 15, 85 20.5 C88 22, 93 21, 95 19.8Z"
      fill={color}
      fillOpacity="0.4"
      stroke={color}
      strokeWidth="0.8"
    />
    {/* Center Blossom */}
    <circle cx="120" cy="20" r="3.5" fill={color} fillOpacity="0.75" />
    <circle cx="114" cy="18" r="2.2" fill="#C48B90" fillOpacity="0.6" />
    <circle cx="126" cy="22" r="2.2" fill="#C48B90" fillOpacity="0.6" />
    {/* Right Leaves */}
    <path
      d="M145 19.8 C150 13, 158 15, 155 20.5 C152 22, 147 21, 145 19.8Z"
      fill={color}
      fillOpacity="0.4"
      stroke={color}
      strokeWidth="0.8"
    />
    <path
      d="M165 20 C170 28, 178 26, 176 20.5 C172 18, 167 19, 165 20Z"
      fill={color}
      fillOpacity="0.3"
      stroke={color}
      strokeWidth="0.8"
    />
    <path
      d="M190 19.5 C198 12, 206 16, 202 21 C198 22, 192 21, 190 19.5Z"
      fill={color}
      fillOpacity="0.35"
      stroke={color}
      strokeWidth="0.8"
    />
  </svg>
);

// Botanical Corner Sprig Frame
export const BotanicalCorner: React.FC<{
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position = 'top-left', className = "w-24 h-24 text-[#7D9080]" }) => {
  const getTransform = () => {
    switch (position) {
      case 'top-right': return 'scaleX(-1)';
      case 'bottom-left': return 'scaleY(-1)';
      case 'bottom-right': return 'scale(-1, -1)';
      default: return 'none';
    }
  };

  return (
    <div
      style={{ transform: getTransform() }}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <path
          d="M6 94 C6 50, 40 10, 94 6"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
        {/* Leaf 1 */}
        <path
          d="M20 70 C12 62, 16 54, 25 58 C27 64, 25 68, 20 70Z"
          fill="currentColor"
          fillOpacity="0.25"
          stroke="currentColor"
          strokeWidth="0.7"
        />
        {/* Leaf 2 */}
        <path
          d="M32 48 C22 42, 28 32, 38 38 C40 44, 38 46, 32 48Z"
          fill="currentColor"
          fillOpacity="0.3"
          stroke="currentColor"
          strokeWidth="0.7"
        />
        {/* Leaf 3 */}
        <path
          d="M48 32 C42 22, 32 28, 38 38 C44 40, 46 38, 48 32Z"
          fill="currentColor"
          fillOpacity="0.3"
          stroke="currentColor"
          strokeWidth="0.7"
        />
        {/* Leaf 4 */}
        <path
          d="M70 20 C62 12, 54 16, 58 25 C64 27, 68 25, 70 20Z"
          fill="currentColor"
          fillOpacity="0.25"
          stroke="currentColor"
          strokeWidth="0.7"
        />
        {/* Berry accents */}
        <circle cx="28" cy="62" r="2.5" fill="#C48B90" fillOpacity="0.65" />
        <circle cx="62" cy="28" r="2.5" fill="#C48B90" fillOpacity="0.65" />
        <circle cx="44" cy="44" r="2" fill="#7D9080" fillOpacity="0.5" />
      </svg>
    </div>
  );
};

// Botanical Wreath Ring (Used in Cover & Closing)
export const BotanicalWreath: React.FC<{ className?: string }> = ({ className = "w-56 h-56 text-[#7D9080]" }) => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Outer Wreath Arc */}
    <circle
      cx="100"
      cy="100"
      r="86"
      stroke="currentColor"
      strokeWidth="1"
      strokeDasharray="4 6"
      strokeOpacity="0.35"
    />
    <circle
      cx="100"
      cy="100"
      r="82"
      stroke="currentColor"
      strokeWidth="0.75"
      strokeOpacity="0.2"
    />
    
    {/* Decorative Leaf clusters around circle */}
    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
      <g key={angle} transform={`rotate(${angle} 100 100)`}>
        <path
          d="M100 16 C95 10, 97 4, 103 8 C105 12, 103 15, 100 16Z"
          fill="currentColor"
          fillOpacity={i % 2 === 0 ? "0.4" : "0.25"}
          stroke="currentColor"
          strokeWidth="0.6"
        />
        <path
          d="M104 22 C110 16, 115 19, 111 25 C107 27, 105 24, 104 22Z"
          fill={i % 3 === 0 ? "#C48B90" : "currentColor"}
          fillOpacity="0.35"
          stroke="currentColor"
          strokeWidth="0.5"
        />
        {i % 2 === 0 && (
          <circle cx="98" cy="22" r="1.8" fill="#C48B90" fillOpacity="0.7" />
        )}
      </g>
    ))}
  </svg>
);

// Wax Seal Icon Badge
export const WaxSealBadge: React.FC<{ initials?: string; className?: string }> = ({
  initials = "A & A",
  className = "w-14 h-14"
}) => (
  <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
      {/* Irregular wax edge */}
      <path
        d="M50 4 C62 3, 73 8, 82 17 C92 27, 96 38, 95 51 C94 65, 87 77, 77 86 C67 94, 52 97, 40 94 C26 91, 14 83, 7 70 C0 58, 2 43, 8 31 C15 18, 28 8, 42 4 Z"
        fill="#C48B90"
      />
      <path
        d="M50 10 C60 9, 70 14, 77 22 C85 30, 89 40, 88 50 C87 62, 81 72, 72 79 C63 86, 50 89, 40 86 C28 83, 18 76, 12 65 C6 54, 8 41, 14 30 C20 19, 32 12, 43 10 Z"
        fill="#B47379"
      />
      {/* Inner Stamp Border */}
      <circle cx="50" cy="50" r="32" stroke="#FAF7F2" strokeWidth="1.2" strokeOpacity="0.75" strokeDasharray="3 2" />
      <circle cx="50" cy="50" r="29" stroke="#FAF7F2" strokeWidth="0.8" strokeOpacity="0.4" />
    </svg>
    <span className="absolute font-serif text-[11px] tracking-widest font-semibold text-[#FAF7F2] drop-shadow-sm text-center">
      {initials}
    </span>
  </div>
);

// Scrapbook Washi Tape
export const WashiTape: React.FC<{
  variant?: 'rose' | 'sage' | 'beige' | 'translucent';
  angle?: number;
  className?: string;
}> = ({ variant = 'rose', angle = -2, className = "w-28 h-6" }) => {
  const getBg = () => {
    switch (variant) {
      case 'sage': return 'bg-[#7D9080]/60 border-y border-[#FAF7F2]/40';
      case 'beige': return 'bg-[#D8CEBD]/75 border-y border-[#FAF7F2]/40';
      case 'translucent': return 'bg-white/50 backdrop-blur-xs border-y border-white/60';
      default: return 'bg-[#C48B90]/65 border-y border-[#FAF7F2]/40';
    }
  };

  return (
    <div
      style={{ transform: `rotate(${angle}deg)` }}
      className={`shadow-xs z-10 pointer-events-none select-none ${getBg()} ${className}`}
      aria-hidden="true"
    >
      <div className="w-full h-full flex items-center justify-between px-1 opacity-40">
        <div className="w-[2px] h-full border-r border-dashed border-black/30" />
        <div className="w-[2px] h-full border-l border-dashed border-black/30" />
      </div>
    </div>
  );
};
