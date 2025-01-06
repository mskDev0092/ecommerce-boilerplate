import { NextResponse, NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(request: NextRequest) {
  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });
  const url = request.nextUrl;

  // Redirect authenticated users from auth pages to the dashboard
  if (
    token &&
    (url.pathname.startsWith("/") ||
      url.pathname.startsWith("/sign-in") ||
      url.pathname.startsWith("/sign-up") ||
      url.pathname.startsWith("/verify"))
  ) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  // Redirect unauthenticated users trying to access protected routes
  if (!token && url.pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  // Allow `/` to be accessible to all users (adjust if this is not desired)
  if (!token && url.pathname === "/") {
    return NextResponse.next();
  }

  // Continue request processing
  return NextResponse.next();
}

// Match specific routes for the middleware
export const config = {
  matcher: ["/sign-in", "/sign-up", "/dashboard/:path*", "/", "/verify/:path*"],
};
