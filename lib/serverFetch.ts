
type NextFetchInit = RequestInit & {
  next?: {
    revalidate?: number | false;
  };
};

export const PUBLIC_REVALIDATE_SECONDS = 0;

export async function getPublicJson<T>(
  url: string,
  fallback: T,
  init: any = {}
): Promise<T> {
  try {
    const res = await fetch(url, {
      ...init,
      headers: {
        ...(init.body
          ? {
              "Content-Type": "application/json",
            }
          : {}),
        ...init.headers,
      },
      // next: init.next ?? {
      //   revalidate: PUBLIC_REVALIDATE_SECONDS,
      // },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(
        `API failed: ${res.status} ${res.statusText}`,
        url
      );

      return fallback;
    }

    return (await res.json()) as T;
  } catch (error) {
    console.error("Public fetch failed:", url, error);

    return fallback;
  }
}