export { default } from 'next-auth/middleware';

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/inventory/:path*',
    '/negotiations/:path*',
    '/logistics/:path*',
    '/finance/:path*',
    '/returns/:path*',
    '/admin/:path*',
  ],
};
