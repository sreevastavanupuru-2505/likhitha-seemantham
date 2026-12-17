import React from 'react';

export function BotanicalCorner({ className = '' }) {
  return (
    <svg className={`botanical-corner ${className}`} viewBox="0 0 260 190" fill="none" aria-hidden="true">
      <path d="M8 178C42 141 74 119 111 92C147 66 189 45 248 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M34 151C24 128 33 111 53 107C55 127 49 141 34 151ZM70 123C64 100 75 85 96 85C91 105 82 117 70 123ZM112 94C108 72 122 58 143 62C133 81 123 91 112 94ZM158 66C157 44 173 33 193 40C181 56 169 64 158 66Z" fill="#8b6b3b" fillOpacity=".2" stroke="currentColor" strokeWidth="1.2"/>
      <g fill="#fffaf1" stroke="#b38b49" strokeWidth=".9">
        <g transform="translate(57 129)"><ellipse cy="-8" rx="4.5" ry="8"/><ellipse cy="8" rx="4.5" ry="8"/><ellipse cx="-8" rx="8" ry="4.5"/><ellipse cx="8" rx="8" ry="4.5"/><circle r="3" fill="#b98d47"/></g>
        <g transform="translate(131 79) scale(.78)"><ellipse cy="-8" rx="4.5" ry="8"/><ellipse cy="8" rx="4.5" ry="8"/><ellipse cx="-8" rx="8" ry="4.5"/><ellipse cx="8" rx="8" ry="4.5"/><circle r="3" fill="#b98d47"/></g>
        <g transform="translate(207 37) scale(.65)"><ellipse cy="-8" rx="4.5" ry="8"/><ellipse cy="8" rx="4.5" ry="8"/><ellipse cx="-8" rx="8" ry="4.5"/><ellipse cx="8" rx="8" ry="4.5"/><circle r="3" fill="#b98d47"/></g>
      </g>
    </svg>
  );
}

export function JasmineArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 110" fill="none" aria-hidden="true">
      <path d="M5 91C45 74 88 51 175 12" stroke="#8d744b" strokeWidth="1.5" strokeLinecap="round"/>
      {[ [35,76,1], [83,53,.78], [137,29,.63] ].map(([x,y,s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill="#fffaf1" stroke="#c9a766" strokeWidth="1">
          <ellipse cy="-10" rx="5" ry="10"/><ellipse cy="10" rx="5" ry="10"/><ellipse cx="-10" rx="10" ry="5"/><ellipse cx="10" rx="10" ry="5"/><ellipse cx="-7" cy="-7" rx="5" ry="9" transform="rotate(-45 -7 -7)"/><ellipse cx="7" cy="7" rx="5" ry="9" transform="rotate(-45 7 7)"/><circle r="3.5" fill="#c69c4e"/>
        </g>
      ))}
      <path d="M58 65C49 48 55 38 71 39C70 53 65 61 58 65ZM103 43C100 28 108 20 122 23C117 36 111 41 103 43Z" fill="#9a9d74" stroke="#71805c"/>
    </svg>
  );
}

export function KalashArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 180" fill="none" aria-hidden="true">
      <path d="M90 17C76 38 56 44 46 67M90 17C104 38 124 44 134 67M90 17C89 43 88 49 90 67" stroke="#72805b" strokeWidth="4" strokeLinecap="round"/>
      <path d="M88 67C70 39 45 40 35 49C49 67 65 74 88 72ZM92 67C110 39 135 40 145 49C131 67 115 74 92 72Z" fill="#8b9a68" stroke="#68794e" strokeWidth="1.5"/>
      <path d="M90 25C73 6 80 2 90 7C100 2 107 6 90 25Z" fill="#b68a45"/>
      <path d="M47 83C47 70 60 61 90 61C120 61 133 70 133 83L124 137C121 153 107 162 90 162C73 162 59 153 56 137L47 83Z" fill="#d9b56f" fillOpacity=".34" stroke="#9a7134" strokeWidth="2.5"/>
      <path d="M48 88C68 100 112 100 132 88M55 132C74 142 106 142 125 132" stroke="#9a7134" strokeWidth="2"/>
      <path d="M77 112Q90 94 103 112Q90 136 77 112Z" fill="#7b1734" fillOpacity=".9"/>
      <path d="M69 78Q90 87 111 78" stroke="#fff2d4" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="90" cy="112" r="5" fill="#e8d6a7"/>
    </svg>
  );
}

export function BanglesArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 150" fill="none" aria-hidden="true">
      {[0,1,2,3,4].map((n) => <ellipse key={n} cx="90" cy="75" rx={72 - n*8} ry={53 - n*6} transform={`rotate(${-18+n*9} 90 75)`} stroke={n%2 ? '#7b1734' : '#c29b52'} strokeWidth={n===2 ? 8 : 5} />)}
      <path d="M34 110Q90 137 146 110" stroke="#eddbad" strokeWidth="2" strokeDasharray="2 5"/>
    </svg>
  );
}

export function LotusArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 120" fill="none" aria-hidden="true">
      <path d="M90 103C54 103 31 81 26 48C52 52 76 69 90 103Z" fill="#7b1734" fillOpacity=".8" stroke="#a77c43"/>
      <path d="M90 103C126 103 149 81 154 48C128 52 104 69 90 103Z" fill="#7b1734" fillOpacity=".8" stroke="#a77c43"/>
      <path d="M90 104C59 80 58 48 90 14C122 48 121 80 90 104Z" fill="#f0d9bd" stroke="#a77c43" strokeWidth="1.5"/>
      <path d="M90 104C73 77 78 50 90 32C102 50 107 77 90 104Z" fill="#cda86a" fillOpacity=".45" stroke="#a77c43"/>
      <path d="M29 108Q90 119 151 108" stroke="#a77c43" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function SwingArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 220 190" fill="none" aria-hidden="true">
      <path d="M30 10H190M48 10V172M172 10V172" stroke="#9c763f" strokeWidth="3" strokeLinecap="round"/>
      <path d="M77 10V119M143 10V119" stroke="#b18a4e" strokeWidth="2"/>
      <path d="M55 119Q110 137 165 119L155 146H65L55 119Z" fill="#7b1734" fillOpacity=".86" stroke="#bd9b5b" strokeWidth="2"/>
      <path d="M70 127Q110 138 150 127" stroke="#f1dfbb" strokeWidth="2"/>
      <path d="M87 117C77 106 80 92 94 87C103 85 110 91 110 101C110 91 117 85 126 87C140 92 143 106 133 117" stroke="#c19a56" strokeWidth="2"/>
      <circle cx="110" cy="75" r="7" fill="#c19a56"/><path d="M110 82V108M110 91L97 101M110 91L123 101" stroke="#c19a56" strokeWidth="2" strokeLinecap="round"/>
      <path d="M18 173Q110 164 202 173" stroke="#9c763f" strokeWidth="1.5"/>
    </svg>
  );
}

export function MangoLeavesArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 190 150" fill="none" aria-hidden="true">
      <path d="M12 22Q94 8 178 22" stroke="#9a7541" strokeWidth="2" strokeLinecap="round"/>
      {Array.from({ length: 7 }, (_, i) => {
        const x = 24 + i * 23;
        const y = 28 + (i % 2) * 4;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${(i - 3) * 7})`}>
          <path d="M0 0C-17 9-18 33 0 46C18 33 17 9 0 0Z" fill="#8c9b68" fillOpacity=".75" stroke="#68794e" strokeWidth="1.3"/>
          <path d="M0 5V40" stroke="#f3e4bd" strokeWidth="1"/>
        </g>;
      })}
      <path d="M24 28V20M47 31V20M70 28V20M93 31V20M116 28V20M139 31V20M162 28V20" stroke="#b38b4b" strokeWidth="1.2"/>
      <path d="M12 22L5 38M178 22L185 38" stroke="#b38b4b" strokeWidth="1.2"/>
    </svg>
  );
}

export function SareeArt({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 180 160" fill="none" aria-hidden="true">
      <path d="M32 17H148L137 137Q90 154 43 137L32 17Z" fill="#781934" fillOpacity=".9" stroke="#b99453" strokeWidth="2"/>
      <path d="M45 18L54 136M60 18L66 140M75 18L78 143M90 18V145M105 18L102 143M120 18L114 140M135 18L126 136" stroke="#e3c88d" strokeOpacity=".72" strokeWidth="1.2"/>
      <path d="M32 17H148L144 39H36L32 17Z" fill="#e3ca92" fillOpacity=".9" stroke="#a57d41"/>
      <path d="M42 28H138M48 33H132" stroke="#7b1734" strokeWidth="1.3" strokeDasharray="2 4"/>
      <path d="M45 116Q90 129 135 116L137 137Q90 154 43 137L45 116Z" fill="#c39b56" fillOpacity=".22" stroke="#e2c78a" strokeWidth="1.2"/>
      <g fill="#e8d5a9"><circle cx="90" cy="66" r="3"/><circle cx="75" cy="86" r="2"/><circle cx="105" cy="86" r="2"/><circle cx="90" cy="105" r="3"/></g>
    </svg>
  );
}
