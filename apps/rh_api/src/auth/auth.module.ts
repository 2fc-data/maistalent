import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { SequelizeModule } from '@nestjs/sequelize';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { JwtStrategy } from './jwt.strategy';
import { LinkedinStrategy } from './strategies/linkedin.strategy';
import { GoogleStrategy } from './strategies/google.strategy';
import { SocialAuthController } from './social-auth.controller';
import { UsersModule } from '../users/users.module';
import { User } from '../database/models/user.model';
import { Profile } from '../database/models/profile.model';
import { PasswordResetToken } from '../database/models/password_reset_token.model';
import { EmailConfirmationToken } from '../database/models/email-confirmation-token.model';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'lawyerOfficeSecret',
      signOptions: { expiresIn: '7d' },
    }),
    SequelizeModule.forFeature([
      User,
      Profile,
      PasswordResetToken,
      EmailConfirmationToken,
    ]),
    UsersModule,
    EmailModule,
  ],
  controllers: [AuthController, SocialAuthController],
  providers: [AuthService, JwtStrategy, LinkedinStrategy, GoogleStrategy],
  exports: [AuthService],
})
export class AuthModule {}
