import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { User } from '../database/models/user.model';
import { PasswordResetToken } from '../database/models/password_reset_token.model';
import { EmailConfirmationToken } from '../database/models/email-confirmation-token.model';
import { UsersService } from '../users/users.service';
import { EmailService } from '../email/email.service';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
    private emailService: EmailService,
    @InjectModel(User) private userModel: typeof User,
    @InjectModel(PasswordResetToken)
    private resetTokenModel: typeof PasswordResetToken,
    @InjectModel(EmailConfirmationToken)
    private confirmTokenModel: typeof EmailConfirmationToken,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByUsername(email);

    if (!user) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    if (!user.is_active) {
      throw new ForbiddenException(
        'Sua conta está desativada. Entre em contato com o suporte.',
      );
    }

    if (!user.email_confirmed) {
      throw new ForbiddenException(
        'E-mail ainda não confirmado. Por favor, verifique sua caixa de entrada.',
      );
    }

    const isPasswordValid = await bcrypt.compare(pass, user.password_hash);

    if (!isPasswordValid) {
      throw new UnauthorizedException('E-mail ou senha incorretos.');
    }

    const plain = user.toJSON();
    delete plain.password_hash;
    return plain;
  }

  async login(user: any) {
    const payload = {
      sub: user.id,
      username: user.username,
      email: user.email,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async socialLogin(profile: {
    linkedin_id?: string;
    google_id?: string;
    email: string;
    name: string;
    provider: 'linkedin' | 'google';
  }) {
    const email = profile.email?.toLowerCase().trim();
    if (!email) {
      throw new BadRequestException(
        'E-mail não fornecido pelo provedor de autenticação.',
      );
    }

    // Try to find existing user by email
    let user = await this.userModel.findOne({ where: { email } });

    if (user) {
      // User exists — link social account if not already linked
      const idField =
        profile.provider === 'linkedin' ? 'linkedin_id' : 'google_id';
      const providerId =
        profile.provider === 'linkedin'
          ? profile.linkedin_id
          : profile.google_id;

      if (!user[idField]) {
        await user.update({ [idField]: providerId });
      }

      if (!user.email_confirmed) {
        await user.update({ email_confirmed: true });
      }
    } else {
      // Create new user
      const providerId =
        profile.provider === 'linkedin'
          ? profile.linkedin_id
          : profile.google_id;
      user = await this.userModel.create({
        name: profile.name,
        email,
        password_hash: null,
        provider: profile.provider,
        provider_id: providerId,
        email_confirmed: true,
        is_active: true,
        [profile.provider === 'linkedin' ? 'linkedin_id' : 'google_id']:
          providerId,
      } as any);
    }

    const payload = {
      sub: user.id,
      username: user.username,
      email: user.email,
    };

    return {
      access_token: this.jwtService.sign(payload),
      user: user.toJSON(),
    };
  }

  async register(data: { name: string; email: string; password: string }) {
    const email = data.email.toLowerCase().trim();

    // Check if user already exists
    const existingUser = await this.userModel.findOne({ where: { email } });
    if (existingUser) {
      throw new ConflictException('Já existe um usuário com este e-mail.');
    }

    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(data.password, salt);

    const user = await this.userModel.create({
      name: data.name,
      email,
      password_hash,
      provider: 'local',
      email_confirmed: false,
      is_active: true,
    } as any);

    // Generate confirmation token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    await this.confirmTokenModel.create({
      userId: user.id,
      token,
      expiresAt,
    });

    // Send confirmation email (graceful — user is already created)
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    try {
      await this.emailService.sendConfirmationEmail(email, token, frontendUrl);
    } catch (emailError) {
      console.error(
        `[Email] Falha ao enviar e-mail de confirmação para ${email}:`,
        emailError.message,
      );
      console.log(`[Email] Token de confirmação para ${email}: ${token}`);
      console.log(
        `[Email] Link de confirmação: ${frontendUrl}/confirm-email?token=${token}`,
      );
    }

    return {
      message: 'Conta criada com sucesso. Verifique seu e-mail para confirmar.',
    };
  }

  async confirmEmail(token: string) {
    const confirmToken = await this.confirmTokenModel.findOne({
      where: { token },
    });

    if (!confirmToken) {
      throw new BadRequestException('Token de confirmação inválido.');
    }

    if (confirmToken.usedAt) {
      throw new BadRequestException('Este token já foi utilizado.');
    }

    if (new Date() > confirmToken.expiresAt) {
      throw new BadRequestException(
        'Token de confirmação expirado. Solicite um novo.',
      );
    }

    // Mark token as used
    await confirmToken.update({ usedAt: new Date() });

    // Confirm user email
    await this.userModel.update(
      { email_confirmed: true },
      { where: { id: confirmToken.userId } },
    );

    return { message: 'E-mail confirmado com sucesso.' };
  }

  async getUserById(id: number) {
    const user = await this.userModel.findByPk(id);
    if (!user) {
      return null;
    }
    const plain = user.toJSON();
    delete plain.password_hash;
    return plain;
  }

  async forgotPassword(email: string) {
    const user = await this.usersService.findOneByEmail(email);
    if (!user) {
      // Don't reveal whether user exists
      return {
        message:
          'Se este e-mail estiver cadastrado, você receberá um link de redefinição.',
      };
    }

    // Invalidate any previous tokens for this user
    await this.resetTokenModel.update(
      { used: true },
      { where: { userId: user.id, used: false } },
    );

    // Generate new token
    const token = crypto.randomBytes(32).toString('hex');
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

    await this.resetTokenModel.create({
      userId: user.id,
      token,
      expiresAt,
    });

    // Send email with reset link (graceful — token is already created)
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';
    try {
      await this.emailService.sendPasswordResetEmail(email, token, frontendUrl);
    } catch (emailError) {
      console.error(
        `[Email] Falha ao enviar e-mail de redefinição para ${email}:`,
        emailError.message,
      );
      console.log(`[Email] Token de redefinição para ${email}: ${token}`);
      console.log(
        `[Email] Link de redefinição: ${frontendUrl}/new-password?token=${token}`,
      );
    }

    return {
      message:
        'Se este e-mail estiver cadastrado, você receberá um link de redefinição.',
    };
  }

  async resetPassword(token: string, newPassword: string) {
    const resetToken = await this.resetTokenModel.findOne({
      where: { token },
    });

    if (!resetToken) {
      throw new BadRequestException('Token de redefinição inválido.');
    }

    if (resetToken.used) {
      throw new BadRequestException('Este token já foi utilizado.');
    }

    if (new Date() > resetToken.expiresAt) {
      throw new BadRequestException(
        'Token de redefinição expirado. Solicite um novo.',
      );
    }

    // Hash new password
    const salt = await bcrypt.genSalt(10);
    const password_hash = await bcrypt.hash(newPassword, salt);

    // Update user password
    await this.usersService.updatePassword(resetToken.userId, password_hash);

    // Mark token as used
    await resetToken.update({ used: true });

    return { message: 'Senha redefinida com sucesso.' };
  }
}
