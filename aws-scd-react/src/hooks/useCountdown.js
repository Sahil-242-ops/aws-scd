import { useState, useEffect } from 'react';

const EVENT_DATE = new Date('2026-09-02T09:00:00+05:30').getTime();

function pad(n) {
  return String(n).padStart(2, '0');
}

export default function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(() => {
    const diff = Math.max(0, EVENT_DATE - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  });

  useEffect(() => {
    const id = setInterval(() => {
      const diff = Math.max(0, EVENT_DATE - Date.now());
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      });
    }, 1000);
    return () => clearInterval(id);
  }, []);

  return {
    days: pad(timeLeft.days),
    hours: pad(timeLeft.hours),
    minutes: pad(timeLeft.minutes),
    seconds: pad(timeLeft.seconds),
  };
}
