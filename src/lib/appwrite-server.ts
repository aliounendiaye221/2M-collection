import { Client, Databases, Storage, Functions, Users } from 'appwrite';

export function getServerServices() {
  const endpoint = process.env.APPWRITE_ENDPOINT;
  const project = process.env.APPWRITE_PROJECT_ID;
  const apiKey = process.env.APPWRITE_API_KEY;
  if (!endpoint || !project || !apiKey) {
    throw new Error('Missing APPWRITE config');
  }
  const client = new Client().setEndpoint(endpoint).setProject(project).setKey(apiKey);
  return {
    databases: new Databases(client),
    storage: new Storage(client),
    functions: new Functions(client),
    users: new Users(client)
  };
}
