import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "./lib/session";

export async function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname;
  
  if (path.startsWith("/admin") && path !== "/admin/login") {
    const sessionCookie = request.cookies.get("session")?.value;
    
    if (!sessionCookie) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    
    try {
      const parsed = await decrypt(sessionCookie);
      if (!parsed) {
        return NextResponse.redirect(new URL("/admin/login", request.url));
      }
    } catch (error) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }
  
  if (path === "/admin/login") {
    const sessionCookie = request.cookies.get("session")?.value;
    if (sessionCookie) {
      try {
        const parsed = await decrypt(sessionCookie);
        if (parsed) {
          return NextResponse.redirect(new URL("/admin", request.url));
        }
      } catch (error) {}
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
}
