type RequestData = {
  count: number;
  firstRequest: number;
  blockedUntil: number;
};

const requests = new Map<string, RequestData>();

const MAX_REQUESTS = 30;
const WINDOW_MS = 60 * 1000; // 1 minute
const BLOCK_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export function rateLimit(ip: string): boolean {
  const now = Date.now();

  let data = requests.get(ip);

  if (!data) {
    requests.set(ip, {
      count: 1,
      firstRequest: now,
      blockedUntil: 0,
    });

    return true;
  }

  // Already blocked
  if (data.blockedUntil > now) {
    return false;
  }

  // Reset after window expires
  if (now - data.firstRequest > WINDOW_MS) {
    data.count = 1;
    data.firstRequest = now;
    data.blockedUntil = 0;

    return true;
  }

  data.count++;

  if (data.count > MAX_REQUESTS) {
    data.blockedUntil = now + BLOCK_DURATION;

    return false;
  }

  return true;
}

/**
 * Cleanup old entries every 5 minutes
 */
setInterval(() => {
  const now = Date.now();

  for (const [ip, data] of requests.entries()) {
    const expired =
      data.blockedUntil < now &&
      now - data.firstRequest > WINDOW_MS;

    if (expired) {
      requests.delete(ip);
    }
  }
}, 5 * 60 * 1000);