import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: ["GPTBot", "ClaudeBot", "Applebot"],
        disallow: "/",
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/main/",
          "/sign-in",
          "/payment-status/",
          "/Discharge/",
          "/Patient/",
        ],
        crawlDelay: 10,
      },
    ],
  };
}
