import { Injectable, Logger } from '@nestjs/common';
import { EmailService } from '../email/email.service';
import { ContactDto, RelocationDto } from './dto/contact.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  constructor(private readonly emailService: EmailService) {}

  async sendContactMessage(dto: ContactDto): Promise<{ success: boolean }> {
    const to = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER;
    if (!to) {
      this.logger.warn('CONTACT_TO_EMAIL and SMTP_USER not set — skipping send');
      return { success: true };
    }

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <h2 style="color:#8b1a3a">Nova mensagem de contato</h2>
        <table style="width:100%;border-collapse:collapse;font-size:15px;color:#333">
          <tr><td style="padding:6px 0;font-weight:bold;width:120px">Nome</td><td>${dto.name}</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold">E-mail</td><td>${dto.email}</td></tr>
          ${dto.phone ? `<tr><td style="padding:6px 0;font-weight:bold">Telefone</td><td>${dto.phone}</td></tr>` : ''}
          ${dto.company ? `<tr><td style="padding:6px 0;font-weight:bold">Empresa</td><td>${dto.company}</td></tr>` : ''}
          <tr><td style="padding:6px 0;font-weight:bold">Assunto</td><td>${dto.subject}</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #ddd;margin:16px 0"/>
        <p style="font-size:15px;color:#444;white-space:pre-wrap">${dto.message}</p>
      </div>`;

    await this.emailService['transporter'].sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      replyTo: dto.email,
      subject: `[Mais Talent] ${dto.subject}`,
      html,
    });

    this.logger.log(`Contact message sent from ${dto.email}`);
    return { success: true };
  }

  async sendRelocationRequest(dto: RelocationDto): Promise<{ success: boolean }> {
    const to = process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER;
    if (!to) {
      this.logger.warn('CONTACT_TO_EMAIL not set — skipping relocation email');
      return { success: true };
    }

    const html = `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px">
        <h2 style="color:#8b1a3a">Nova solicitação de recolocação</h2>
        <table style="width:100%;border-collapse:collapse;font-size:15px;color:#333">
          <tr><td style="padding:6px 0;font-weight:bold;width:140px">Nome</td><td>${dto.name}</td></tr>
          <tr><td style="padding:6px 0;font-weight:bold">E-mail</td><td>${dto.email}</td></tr>
          ${dto.phone ? `<tr><td style="padding:6px 0;font-weight:bold">Telefone</td><td>${dto.phone}</td></tr>` : ''}
          ${dto.currentRole ? `<tr><td style="padding:6px 0;font-weight:bold">Cargo Atual</td><td>${dto.currentRole}</td></tr>` : ''}
          ${dto.targetArea ? `<tr><td style="padding:6px 0;font-weight:bold">Área Pretendida</td><td>${dto.targetArea}</td></tr>` : ''}
        </table>
        ${dto.experience ? `<hr style="border:none;border-top:1px solid #ddd;margin:16px 0"/><p style="font-size:15px;color:#444;white-space:pre-wrap">${dto.experience}</p>` : ''}
      </div>`;

    await this.emailService['transporter'].sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      replyTo: dto.email,
      subject: '[Mais Talent] Solicitação de Recolocação',
      html,
    });

    this.logger.log(`Relocation request sent from ${dto.email}`);
    return { success: true };
  }
}
