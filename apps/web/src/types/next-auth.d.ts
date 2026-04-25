import 'next-auth';
import 'next-auth/jwt';
import type { UserRole } from '@/lib/auth';

declare module 'next-auth' {
  interface User {
    id: string;
    email: string;
    name?: string | null;
    role: UserRole;
    accessToken: string;
    accessTokenExpires: number;
  }

  interface Session {
    user: {
      id: string;
      email: string;
      name?: string | null;
      image?: string | null;
      role: UserRole;
    };
    accessToken?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    id?: string;
    role?: UserRole;
    accessToken?: string;
    accessTokenExpires?: number;
  }
}
