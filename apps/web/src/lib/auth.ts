import type { AuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { apiFetch, ApiError } from './api-client';

export type UserRole = 'ADMIN' | 'OPERATOR' | 'VIEWER';

interface LoginResponse {
  accessToken: string;
  expiresIn: number;
  user: {
    id: string;
    email: string;
    name: string | null;
    role: UserRole;
  };
}

export const authOptions: AuthOptions = {
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/login',
  },
  providers: [
    Credentials({
      name: 'Email & password',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }
        try {
          const data = await apiFetch<LoginResponse>('/auth/login', {
            method: 'POST',
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });
          return {
            id: data.user.id,
            email: data.user.email,
            name: data.user.name ?? data.user.email,
            role: data.user.role,
            accessToken: data.accessToken,
            accessTokenExpires: Date.now() + data.expiresIn * 1000,
          };
        } catch (err) {
          if (err instanceof ApiError) {
            return null;
          }
          throw err;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.accessToken = user.accessToken;
        token.accessTokenExpires = user.accessTokenExpires;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as UserRole;
      }
      session.accessToken = token.accessToken as string | undefined;
      return session;
    },
  },
};
