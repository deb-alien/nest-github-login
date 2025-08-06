import { registerAs } from '@nestjs/config';

export default registerAs('appConfig', () => ({
  oauthClientId: process.env.OAUTH_CLIENT_ID,
  oauthClientSecret: process.env.OAUTH_CLIENT_SECRET,
  oauthCallbackUrl: process.env.OAUTH_CALLBACK_URL,
}));
