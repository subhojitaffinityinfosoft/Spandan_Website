export async function apiClient(
  url: string,
  options?: RequestInit,
  access_token?: string
) {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(access_token && {
        Authorization: `Bearer ${access_token}`,
      }),
    },
  });

  if (!res.ok) {
    throw new Error("API Error");
  }

  return res.json();
}