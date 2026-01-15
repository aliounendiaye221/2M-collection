import { cookies } from 'next/headers';
import { getBrowserServices } from './appwrite-client';

export async function getSession() {
  const sessionCookie = cookies().get('appwrite-session')?.value;
  if (!sessionCookie) return null;
  const { account } = getBrowserServices();
  try {
    return await account.get();
  } catch (err) {
    console.error('session error', err);
    return null;
  }
}
