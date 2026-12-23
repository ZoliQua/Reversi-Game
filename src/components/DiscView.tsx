import type { Side } from '../logic/board';

/**
 * One disc. Dark is a dark disc with a light double ring and a dashed inner ring, light is a solid
 * pale disc with a thin dark rim, so the sides differ in pattern and not only in colour.
 */
export function DiscView({ side, className = 'reversi-disc' }: { side: Side; className?: string }) {
  const light = side === 'light';
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" data-side={side} data-testid={`disc-${side}`}>
      <circle cx="50" cy="50" r="42" fill={light ? '#fbf5e6' : '#241c17'} stroke={light ? '#3b2a1a' : '#f1dfb8'} strokeWidth="4" />
      {light ? (
        <circle cx="50" cy="50" r="31" fill="none" stroke="#d6c39a" strokeWidth="2" />
      ) : (
        <>
          <circle cx="50" cy="50" r="32" fill="none" stroke="#f1dfb8" strokeWidth="3" />
          <circle cx="50" cy="50" r="22" fill="none" stroke="#f1dfb8" strokeWidth="2" strokeDasharray="5 4" />
        </>
      )}
    </svg>
  );
}
