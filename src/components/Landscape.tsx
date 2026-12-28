import { memo } from 'react';

function noise(i: number) {
  const n = Math.sin(i * 323.78 + 77) * 924.53;
  return n - Math.floor(n);
}

export const Landscape = memo(function Landscape() {
  return (
    <div aria-hidden="true">
      <svg className="stars" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
        {Array.from({ length: 190 }, (_, i) => (
          <circle key={i} cx={noise(i)*1440} cy={noise(i+251)*620} r={.35+noise(i+700)} opacity={noise(i+800)*.75+.15} />
        ))}
      </svg>
      <i className="meteor" />
      <canvas className="trail" />
    </div>
  );
});
