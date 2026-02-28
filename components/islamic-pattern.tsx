"use client"

export function IslamicPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-15"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="islamic-star"
          x="0"
          y="0"
          width="200"
          height="200"
          patternUnits="userSpaceOnUse"
        >
          {/* 8-pointed star pattern */}
          <g stroke="#2a5a2a" strokeWidth="1" fill="none">
            {/* Outer octagon */}
            <polygon points="100,10 141,29 170,59 190,100 170,141 141,171 100,190 59,171 30,141 10,100 30,59 59,29" />
            {/* Inner star */}
            <polygon points="100,30 120,70 160,70 130,95 145,135 100,110 55,135 70,95 40,70 80,70" />
            {/* Cross lines */}
            <line x1="100" y1="0" x2="100" y2="200" />
            <line x1="0" y1="100" x2="200" y2="100" />
            {/* Diagonal lines */}
            <line x1="0" y1="0" x2="200" y2="200" />
            <line x1="200" y1="0" x2="0" y2="200" />
            {/* Inner decorations */}
            <circle cx="100" cy="100" r="25" />
            <circle cx="100" cy="100" r="50" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#islamic-star)" />
    </svg>
  )
}
