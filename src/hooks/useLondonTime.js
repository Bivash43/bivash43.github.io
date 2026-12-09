import { useEffect, useState } from 'react';

function getLondonClockSnapshot(date = new Date()) {
  const timeParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const dateParts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/London',
    weekday: 'short',
    day: '2-digit',
    timeZoneName: 'short',
  }).formatToParts(date);

  const lookup = (parts, type) =>
    parts.find((part) => part.type === type)?.value ?? '';

  const hours = lookup(timeParts, 'hour');
  const minutes = lookup(timeParts, 'minute');
  const seconds = lookup(timeParts, 'second');
  const weekday = lookup(dateParts, 'weekday').toUpperCase();
  const day = lookup(dateParts, 'day');
  const rawZone = lookup(dateParts, 'timeZoneName').toUpperCase();
  const zoneName = rawZone.startsWith('GMT') ? 'GMT' : rawZone;

  return {
    hours,
    minutes,
    seconds,
    formatted: `${hours}:${minutes}`,
    isEvenSecond: Number(seconds) % 2 === 0,
    dateLabel: `${weekday} ${day}`,
    zoneName,
  };
}

export function useLondonTime() {
  const [clock, setClock] = useState(() => getLondonClockSnapshot());

  useEffect(() => {
    let timeoutId;

    const scheduleTick = () => {
      const now = new Date();
      setClock(getLondonClockSnapshot(now));
      const msUntilNextSecond = 1000 - now.getMilliseconds() + 15;
      timeoutId = window.setTimeout(scheduleTick, msUntilNextSecond);
    };

    scheduleTick();

    return () => {
      if (timeoutId) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return clock;
}
