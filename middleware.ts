import { auth } from "@/auth";
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
    const session = await auth();
    const protectedRoutes = [
        '/dashboard',
        '/dashboard/profile',
        '/dashboard/settings',
    ];

    const isProtectedRoute = protectedRoutes.some((route) => {
        request.nextUrl.pathname.startsWith(route);
    })

    if (!isProtectedRoute && !session) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    if (isProtectedRoute && !session) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next();
}

export const config = {
    matcher: '/dashboard/:path*',
}