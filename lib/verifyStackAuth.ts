import { jwtVerify, createRemoteJWKSet } from 'jose';

const getProjectId = (): string => {
  const projectId = process.env.STACK_AUTH_PROJECT_ID || process.env.NEXT_PUBLIC_STACK_PROJECT_ID;
  if (!projectId) {
    throw new Error('STACK_AUTH_PROJECT_ID is not set');
  }
  return projectId;
};

const getJwksUrl = (): URL => {
  const fromEnv = process.env.STACK_AUTH_JWKS_URL;
  const projectId = getProjectId();
  const url = fromEnv || `https://api.stack-auth.com/api/v1/projects/${projectId}/.well-known/jwks.json`;
  return new URL(url);
};

const JWKS = createRemoteJWKSet(getJwksUrl());

export async function verifyStackAuthToken(authorizationHeader?: string) {
  if (!authorizationHeader || !authorizationHeader.startsWith('Bearer ')) {
    throw new Error('Missing or invalid Authorization header');
  }

  const token = authorizationHeader.split(' ')[1];

  const projectId = getProjectId();
  const issuer = `https://api.stack-auth.com/api/v1/projects/${projectId}`;

  const { payload } = await jwtVerify(token, JWKS, { issuer });
  return payload;
}


