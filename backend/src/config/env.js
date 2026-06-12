const REQUIRED_ENV_VARS = ['MONGODB_URI', 'JWT_SECRET'];

const WEAK_JWT_SECRETS = new Set([
  'your_jwt_secret_key',
  'secret',
  'jwt_secret',
  'changeme',
]);

export function validateEnv() {
  const missing = REQUIRED_ENV_VARS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }

  if (process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be at least 32 characters long');
  }

  if (WEAK_JWT_SECRETS.has(process.env.JWT_SECRET)) {
    throw new Error('JWT_SECRET is too weak. Use a cryptographically secure random string');
  }
}
