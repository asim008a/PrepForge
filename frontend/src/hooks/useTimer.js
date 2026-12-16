import { useState, useEffect, useCallback } from 'react';

/**
 * Countdown timer hook for timed interview sessions.
 * @param {number} initialSeconds
 * @param {{ autoStart?: boolean, onComplete?: () => void }} [options]
 */
export function useTimer(initialSeconds = 1800, options = {}) {
  const { autoStart = false, onComplete } = options;
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
  }, [initialSeconds]);

  useEffect(() => {
    if (!isRunning || secondsLeft <= 0) return undefined;

    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          if (onComplete) onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(timerId);
  }, [isRunning, secondsLeft, onComplete]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const toggle = useCallback(() => setIsRunning((prev) => !prev), []);
  const reset = useCallback(
    (nextSeconds = initialSeconds) => {
      setIsRunning(false);
      setSecondsLeft(nextSeconds);
    },
    [initialSeconds]
  );

  return {
    secondsLeft,
    elapsedSeconds: Math.max(0, initialSeconds - secondsLeft),
    isRunning,
    start,
    pause,
    toggle,
    reset,
  };
}

/**
 * Elapsed interview timer hook counting upward in seconds while running.
 * Cleans up intervals on pause, stop, and component unmount.
 * @param {number} initialElapsedSeconds
 * @param {{ autoStart?: boolean }} [options]
 */
export function useElapsedTimer(initialElapsedSeconds = 0, options = {}) {
  const { autoStart = false } = options;
  const [elapsedSeconds, setElapsedSeconds] = useState(initialElapsedSeconds);
  const [isRunning, setIsRunning] = useState(autoStart);

  useEffect(() => {
    if (!isRunning) return undefined;

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isRunning]);

  const start = useCallback(() => setIsRunning(true), []);
  const pause = useCallback(() => setIsRunning(false), []);
  const stop = useCallback(() => setIsRunning(false), []);
  const syncElapsed = useCallback((nextSeconds) => {
    setElapsedSeconds(Math.max(0, Number(nextSeconds) || 0));
  }, []);

  return {
    elapsedSeconds,
    isRunning,
    start,
    pause,
    stop,
    syncElapsed,
  };
}
