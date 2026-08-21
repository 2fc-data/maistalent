import { Body, Controller, Post, HttpCode, HttpStatus } from '@nestjs/common';
import { ContactService } from './contact.service';
import { ContactDto, RelocationDto } from './dto/contact.dto';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  async sendContact(@Body() dto: ContactDto) {
    return this.contactService.sendContactMessage(dto);
  }

  @Post('relocation')
  @HttpCode(HttpStatus.OK)
  async sendRelocation(@Body() dto: RelocationDto) {
    return this.contactService.sendRelocationRequest(dto);
  }
}
