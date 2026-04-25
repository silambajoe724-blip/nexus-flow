import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { apiFetch } from '@/lib/api-client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

interface ApiUser {
  id: string;
  email: string;
  name: string | null;
  role: 'ADMIN' | 'OPERATOR' | 'VIEWER';
  isActive: boolean;
  createdAt: string;
}

export const metadata = { title: 'Users · NexusFlow AI' };

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect('/login');
  }
  if (session.user.role !== 'ADMIN') {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Forbidden</CardTitle>
          <CardDescription>
            This page is restricted to ADMIN users. Your current role is{' '}
            <span className="font-mono">{session.user.role}</span>.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  let users: ApiUser[] = [];
  let error: string | null = null;
  try {
    users = await apiFetch<ApiUser[]>('/users', { token: session.accessToken });
  } catch (err) {
    error = err instanceof Error ? err.message : 'Failed to load users';
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Admin
        </p>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">Users &amp; roles</h1>
        <p className="mt-2 text-muted-foreground">
          Manage NexusFlow workspace members. First registered account is promoted to ADMIN.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All users</CardTitle>
          <CardDescription>
            Powered by the NestJS <code className="font-mono text-xs">/api/users</code> endpoint
            (ADMIN role required).
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-left text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="py-2 font-medium">Name</th>
                  <th className="py-2 font-medium">Email</th>
                  <th className="py-2 font-medium">Role</th>
                  <th className="py-2 font-medium">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((u) => (
                  <tr key={u.id}>
                    <td className="py-3">{u.name ?? '—'}</td>
                    <td className="py-3 font-mono text-xs">{u.email}</td>
                    <td className="py-3">
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-medium">
                        {u.role}
                      </span>
                    </td>
                    <td className="py-3 text-muted-foreground">
                      {new Date(u.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {users.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="py-6 text-center text-muted-foreground">
                      No users yet.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
