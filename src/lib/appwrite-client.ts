import { Client, Account, Databases, Storage } from 'appwrite';

let client: Client | null = null;

function getClient() {
  if (client) return client;
  const endpoint = process.env.NEXT_PUBLIC_APPWRITE_ENDPOINT;
  const project = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID;
  if (!endpoint || !project) {
    throw new Error('Missing NEXT_PUBLIC_APPWRITE_ENDPOINT or NEXT_PUBLIC_APPWRITE_PROJECT_ID');
  }
  client = new Client().setEndpoint(endpoint).setProject(project);
  return client;
}

export function getBrowserServices() {
  const c = getClient();
  return {
    account: new Account(c),
    databases: new Databases(c),
    storage: new Storage(c)
  };
}
