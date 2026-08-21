import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendConfirmationEmail(
    to: string,
    token: string,
    frontendUrl: string,
  ): Promise<void> {
    const confirmUrl = `${frontendUrl}/confirm-email?token=${token}`;

    await this.transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject: 'Confirme seu e-mail',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333;">Bem-vindo ao RH App!</h2>
          <p style="color: #555; font-size: 16px;">
            Obrigado por se cadastrar. Por favor, confirme seu e-mail clicando no botão abaixo:
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${confirmUrl}"
               style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
              Confirmar E-mail
            </a>
          </div>
          <p style="color: #888; font-size: 14px;">
            Se você não se cadastrou, pode ignorar este e-mail.
          </p>
          <p style="color: #888; font-size: 14px;">
            Este link expira em 24 horas.
          </p>
        </div>
      `,
    });
  }

  async sendPasswordResetEmail(
    to: string,
    token: string,
    frontendUrl: string,
  ): Promise<void> {
    const resetUrl = `${frontendUrl}/new-password?token=${token}`;

    await this.transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject: 'Redefina sua senha',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #333;">Redefinição de Senha</h2>
          <p style="color: #555; font-size: 16px;">
            Você solicitou a redefinição da sua senha. Clique no botão abaixo para definir uma nova senha:
          </p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${resetUrl}"
               style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-size: 16px; font-weight: bold;">
              Redefinir Senha
            </a>
          </div>
          <p style="color: #888; font-size: 14px;">
            Se você não solicitou a redefinição, pode ignorar este e-mail.
          </p>
          <p style="color: #888; font-size: 14px;">
            Este link expira em 1 hora.
          </p>
        </div>
      `,
    });
  }
}
