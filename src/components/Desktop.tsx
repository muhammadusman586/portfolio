import Buddy from './Buddy';

export default function Desktop({ lines }: { lines: string[] }) {
  return (
    <div className="desk">
      <div data-tilt="4">
        <svg viewBox="0 0 560 500" aria-hidden="true" stroke="#24231f" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round" fill="#efe9d9">
          <defs>
            <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M0 5L5 0" strokeWidth="1" opacity=".36" />
            </pattern>
            <pattern id="scan" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M0 0H5" stroke="white" opacity=".06" strokeWidth="2" />
            </pattern>
            <radialGradient id="glass">
              <stop stopColor="#49473e" /><stop offset="1" stopColor="#242523" />
            </radialGradient>
            <path id="cord" d="M385 312C519 280 499 364 456 350S482 300 512 345Q534 380 457 404" />
            <path id="star" d="M0-21Q2-2 17 0Q2 3 0 21Q-2 3-17 0Q-2-2 0-21Z" />
          </defs>
          <ellipse cx="292" cy="411" rx="231" ry="40" fill="url(#hatch)" stroke="none" />
          <use href="#cord" fill="none" strokeWidth="8" />
          <use href="#cord" fill="none" stroke="#aaa38e" strokeWidth="2" />
          <path d="M116 307v42q0 10 10 11l248 23 65-37v-40Z" fill="#918b7c" />
          <path d="M116 307v42q0 10 10 11l248 23v-40Z" fill="#c4beaf" />
          <path d="M99 82Q99 66 115 61l70-23q9-3 24-2l223 20q21 2 21 25v236q0 12-12 19l-65 33Z" fill="#fffdf2" />
          <path d="M377 92l70-29q6 6 6 18v236q0 12-12 19l-65 33Z" fill="#b5ae9e" />
          <path d="M394 97l56-24v246l-56 30Z" fill="url(#hatch)" stroke="none" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M407 ${132 + i*9}l32-14`} strokeWidth="4" />)}
          <g transform="matrix(1 .09 0 1 97 65)">
            <rect width="294" height="281" rx="18" />
            <rect x="5" y="5" width="284" height="270" rx="14" fill="none" stroke="#fffdf6" strokeWidth="5" />
            <rect x="20" y="20" width="254" height="199" rx="21" fill="#a59f90" />
            <path d="M25 210l22-22h201l21 22q-5 9-17 9H40q-11 0-15-9" fill="#fffcf1" strokeWidth="2" />
            <rect x="32" y="31" width="230" height="176" rx="26" fill="url(#glass)" />
            <rect x="32" y="31" width="230" height="176" rx="26" fill="url(#scan)" />
            <path d="M45 77V60q0-15 16-15h34" fill="none" stroke="white" opacity=".25" strokeWidth="6" />
            <path d="M231 195q16 0 16-16" stroke="white" opacity=".18" fill="none" />
            <rect x="24" y="234" width="30" height="29" rx="5" fill="#ff712e" />
            <path d="M39 241v9m-6-5a8 8 0 1 0 12 0" fill="none" strokeWidth="2.5" />
            <circle cx="70" cy="249" r="4" fill="#a6d974" strokeWidth="2" />
            <rect x="164" y="241" width="106" height="8" rx="4" fill="#302f29" />
            <path d="M249 259h17" />
          </g>
          <path d="M247 355C208 340 147 354 117 382" fill="none" strokeWidth="6" />
          <path d="M42 412v13q0 6 8 7l279 31q8 1 14-4l60-49v-14Z" fill="#aaa497" />
          <path d="M42 412l72-47q4-3 11-2l278 33-70 55Z" />
          <g transform="matrix(1 .115 -1.28 .91 119 369)" strokeWidth="2.3">
            {Array.from({ length: 4 }, (_, row) =>
              Array.from({ length: 13 }, (_, col) => {
                if (row === 3 && col > 3 && col < 10) return null;
                return <rect key={col} x={col*20} y={row*11} width={row === 3 && col === 3 ? 137 : 17} height="9" rx="2" fill={row === 0 && !col || row === 2 && col === 12 ? '#ff712e' : '#fffdf5'} />;
              })
            )}
          </g>
          <path d="M410 430q0-16 29-30c21-10 61 7 46 29q-20 30-62 18-13-4-13-17Z" fill="#b4ac9d" />
          <path d="M410 427c3-17 30-35 51-29s35 19 16 34q-24 19-57 8-12-4-10-13Z" />
          <path d="M427 407q31-2 49 25m-25-19 13-13" fill="none" strokeWidth="2.5" />
          <g fill="#ff712e" strokeWidth="2.6">
            <use href="#star" x="54" y="177" />
            <use href="#star" transform="translate(495 104) scale(1.16)" />
            <use href="#star" transform="translate(521 140) scale(.56)" />
            <use href="#star" transform="translate(58 330) scale(.7)" />
          </g>
          <path d="M75 85 52 75m38-7L74 44m36 9-2-19" stroke="#ff712e" strokeWidth="6" />
        </svg>
        <Buddy id="main" className="hero-buddy" lines={lines} />
      </div>
    </div>
  );
}
