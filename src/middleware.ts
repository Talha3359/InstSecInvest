import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAdminRoute = req.nextUrl.pathname.startsWith('/admin/dashboard');
    const isAdminApiRoute = req.nextUrl.pathname.startsWith('/api/admin');

    // Check if accessing admin routes without admin role
    if ((isAdminRoute || isAdminApiRoute) && token?.role !== 'admin') {
      if (isAdminApiRoute) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
      }
      return NextResponse.redirect(new URL('/admin/login', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token, req }) => {
        const isAdminLoginPage = req.nextUrl.pathname === '/admin/login';
        
        // Allow access to admin login page without auth
        if (isAdminLoginPage) {
          return true;
        }

        // Require auth for protected routes
        return !!token;
      },
    },
  }
);

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/profile/:path*',
    '/admin/dashboard/:path*',
    '/api/admin/:path*',
  ],
};
