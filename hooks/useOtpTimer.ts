"use client";

import { useEffect, useState } from "react";

export function useOtpTimer(initialTime = 30) {
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    setTimeLeft(initialTime);
  }, [initialTime]);

  useEffect(() => {
    if (timeLeft === null) return;

    if (timeLeft <= 0) {
      setExpired(true);
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft((prev) => (prev ? prev - 1 : 0));
    }, 1000);

    return () => clearTimeout(timer);
  }, [timeLeft]);

  const reset = () => {
    setTimeLeft(initialTime);
    setExpired(false);
  };

  return {
    timeLeft,
    expired,
    reset,
  };
}