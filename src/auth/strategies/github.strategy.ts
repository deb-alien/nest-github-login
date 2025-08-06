import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Profile, Strategy } from 'passport-github2';
import { AuthService } from '../auth.service';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor(
    private readonly authService: AuthService,
    private readonly config: ConfigService,
  ) {
    super({
      clientID: config.get('oauthClientId') as string,
      clientSecret: config.get('oauthClientSecret') as string,
      callbackURL: config.get('oauthCallbackUrl') as string,
      scope: ['user:email'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: Profile) {
    const user = await this.authService.validateGitHubUser({
      email: profile?.emails?.[0].value ?? '',
      username: profile.username ?? '',
    });
    return user || null;
  }
}
