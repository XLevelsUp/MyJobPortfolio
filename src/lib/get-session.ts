import { auth } from './auth';
import { AuthenticationError } from './errors';
import type { Session } from 'next-auth';

export type AuthenticatedSession = Session & {
  user: NonNullable<Session['user']> & { id: string };
};

export async function getRequiredSession(): Promise<AuthenticatedSession> {
  const session = await auth();
  if (!session?.user?.id) {
    throw new AuthenticationError();
  }
  return session as AuthenticatedSession;
}
