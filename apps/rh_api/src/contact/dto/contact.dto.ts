import { IsEmail, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class ContactDto {
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @IsString()
  @MaxLength(120)
  name!: string;

  @IsNotEmpty({ message: 'E-mail é obrigatório' })
  @IsEmail({}, { message: 'E-mail inválido' })
  email!: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  company?: string;

  @IsNotEmpty({ message: 'Assunto é obrigatório' })
  @IsString()
  @MaxLength(160)
  subject!: string;

  @IsNotEmpty({ message: 'Mensagem é obrigatória' })
  @IsString()
  @MaxLength(4000)
  message!: string;
}

export class RelocationDto {
  @IsNotEmpty({ message: 'Nome é obrigatório' })
  @IsString()
  @MaxLength(120)
  name!: string;

  @IsNotEmpty({ message: 'E-mail é obrigatório' })
  @IsEmail({}, { message: 'E-mail inválido' })
  email!: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  phone?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  currentRole?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  targetArea?: string;

  @IsOptional()
  @IsString()
  @MaxLength(4000)
  experience?: string;
}
