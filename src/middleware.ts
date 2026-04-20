import { NextRequest, NextResponse } from "next/server";

export const config = {
  matcher: ["/admin/:path*", "/api/services/:path*(!^/api/services$)"],
};

export function middleware(request: NextRequest) {
  // Admin routes need auth
  if (request.nextUrl.pathname.startsWith("/admin")) {
    // TODO: Add session-based auth when admin panel is built
    return NextResponse.next();
  }

  // Write operations on individual services need auth
  if (
    request.nextUrl.pathname.startsWith("/api/services/") &&
    (request.method === "PATCH" || request.method === "DELETE")
  ) {
    const authHeader = request.headers.get("authorization");
    if (!authHeader) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  return NextResponse.next();
}