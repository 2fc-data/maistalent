import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-linkedin-oauth2';

@Injectable()
export class LinkedinStrategy extends PassportStrategy(Strategy, 'linkedin') {
  constructor() {
    super({
      clientID: process.env.LINKEDIN_CLIENT_ID || 'not-configured',
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET || 'not-configured',
      callbackURL:
        process.env.LINKEDIN_CALLBACK_URL ||
        'http://localhost:3000/auth/linkedin/redirect',
      scope: ['openid', 'profile', 'email'],
    } as any);
  }

  async validate(
    accessToken: string,
    refreshToken: string,
    profile: any,
    done: Function,
  ): Promise<void> {
    const { id, emails, displayName } = profile;
    const user = {
      linkedin_id: id,
      email: emails?.[0]?.value,
      name: displayName,
      provider: 'linkedin',
    };
    done(null, user);
  }
}
