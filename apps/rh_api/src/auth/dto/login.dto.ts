import { IsString, IsNotEmpty, IsOptional, MinLength } from 'class-validator';

export class LoginDto {
  @IsString({ message: 'E-mail ou nome de usuário deve ser um texto' })
  @IsOptional()
  email?: string;

  @IsString({ message: 'E-mail ou nome de usuário deve ser um texto' })
  @IsOptional()
  username?: string;

  @IsString({ message: 'Senha deve ser um texto' })
  @IsNotEmpty({ message: 'Senha é obrigatória' })
  @MinLength(6, { message: 'A senha deve ter pelo menos 6 caracteres' })
  password: string;
}
