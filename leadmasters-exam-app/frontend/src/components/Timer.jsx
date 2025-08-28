import React, { useEffect, useState } from 'react';

export default function Timer({ durationMs, onExpire }) {
  const [remaining, setRemaining] = useState(durationMs);

  useEffect(() => {
    const startedAt = Date.now();
    const id = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      const left = Math.max(durationMs - elapsed, 0);
      setRemaining(left);
      if (left <= 0) {
        clearInterval(id);
        onExpire && onExpire();
      }
    }, 500);
    return () => clearInterval(id);
  }, [durationMs, onExpire]);

  const minutes = Math.floor(remaining / 60000);
  const seconds = Math.floor((remaining % 60000) / 1000);
  return <div className="timer">Time Left: {minutes}:{seconds.toString().padStart(2,'0')}</div>;
}
