import type { Status } from '../content/types';

/** Statusen visas med form och text, inte bara färg. */
export function StatusMark({ status, size = 14 }: { status: Status; size?: number }) {
  const r = size / 2 - 1.5;
  const c = size / 2;
  return (
    <svg className={`mark mark--${status}`} width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" focusable="false">
      {status === 'visat' && <circle cx={c} cy={c} r={r} />}
      {status === 'sidan' && (
        <>
          <circle cx={c} cy={c} r={r} fill="none" strokeWidth="1.5" />
          <circle cx={c} cy={c} r={r / 2.4} />
        </>
      )}
      {status === 'lucka' && <circle cx={c} cy={c} r={r} fill="none" strokeWidth="1.5" strokeDasharray="2.4 2" />}
    </svg>
  );
}
