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

  userProfile(
    accessToken: string,
    done: (err?: Error | null, profile?: any) => void,
  ): void {
    fetch('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(`LinkedIn userinfo failed with status ${res.status}`);
        }
        return res.json();
      })
      .then((info: any) => {
        const displayName =
          info.name ||
          [info.given_name, info.family_name].filter(Boolean).join(' ') ||
          info.email;
        done(null, {
          provider: 'linkedin',
          id: info.sub,
          displayName,
          emails: info.email ? [{ value: info.email }] : [],
        });
      })
      .catch((err) => done(err));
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
