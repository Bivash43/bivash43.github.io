import { useLondonTime } from '../hooks/useLondonTime';

export function DeskClock() {
  const { hours, minutes, isEvenSecond, dateLabel, zoneName } = useLondonTime();

  return (
    <div
      className="desk-clock-layer"
      id="london-desk-clock"
      role="timer"
      aria-live="off"
      aria-label={`Current London time ${hours}:${minutes}`}
    >
      <div className="desk-clock-body">
        <div className="desk-clock-screen">
          <time className="desk-clock-digits" dateTime={`${hours}:${minutes}`}>
            <span>{hours}</span>
            <span
              className={`desk-clock-colon ${
                isEvenSecond ? '' : 'desk-clock-colon--dim'
              }`}
              aria-hidden="true"
            >
              :
            </span>
            <span>{minutes}</span>
          </time>

          <div className="desk-clock-meta" aria-hidden="true">
            <span className="desk-clock-zone">{zoneName || 'LDN'}</span>
            <span>{dateLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
