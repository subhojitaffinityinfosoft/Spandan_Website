// // proxy.ts

// import { NextRequest, NextResponse } from "next/server";

// export function proxy(request: NextRequest) {
//   const token = request.cookies.get("access_token");

//   const { pathname } = request.nextUrl;

//   // protected routes
//   const isProtectedRoute = pathname.startsWith("/main");

//   // auth routes
//   const isAuthRoute = pathname.startsWith("/sign-in")

//   // =========================
//   // If user is NOT logged in
//   // =========================
//   if (!token && isProtectedRoute) {
//     return NextResponse.redirect(
//       new URL("/sign-in", request.url)
//     );
//   }

//   // =========================
//   // If user IS logged in
//   // =========================
//   if (token && isAuthRoute) {
//     return NextResponse.redirect(
//       new URL("/main/dashboard", request.url)
//     );
//   }

//   return NextResponse.next();
// }

// export const config = {
//   matcher: ["/main/:path*", "/sign-in"],
// };


import { NextRequest, NextResponse } from "next/server";
// import { rateLimit } from "./lib/ratelimit";

function getClientIp(request: NextRequest): string {
  // x-forwarded-for may contain multiple IPs:
  // client, proxy1, proxy2
  const forwardedFor = request.headers.get("x-forwarded-for");

  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }

  const realIp = request.headers.get("x-real-ip");

  if (realIp) {
    return realIp;
  }

  return "unknown";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /**
   * ============================================
   * Rate Limit ONLY API Routes
   * ============================================
   */
  // if (!pathname.startsWith("/api")) {
  //   const ip = getClientIp(request);

  //   const allowed = rateLimit(ip);

  //   if (!allowed) {
  //     return NextResponse.json(
  //       {
  //         success: false,
  //         message:
  //           "Too many requests. Please try again later.",
  //       },
  //       {
  //         status: 429,
  //       }
  //     );
  //   }
  // }

  /**
   * ============================================
   * Existing Authentication Logic
   * ============================================
   */

  const token = request.cookies.get("access_token");

  const isProtectedRoute = pathname.startsWith("/main");

  const isAuthRoute = pathname.startsWith("/sign-in");

  // User is NOT logged in
  if (!token && isProtectedRoute) {
    return NextResponse.redirect(
      new URL("/sign-in", request.url)
    );
  }

  // User IS already logged in
  if (token && isAuthRoute) {
    return NextResponse.redirect(
      new URL("/main/dashboard", request.url)
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/main/:path*",
    "/sign-in",
    // "/api/:path*",
  ],
};