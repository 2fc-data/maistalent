import { IsString, IsNotEmpty } from 'class-validator';

export class ConfirmEmailDto {
  @IsString({ message: 'Token deve ser um texto' })
  @IsNotEmpty({ message: 'Token é obrigatório' })
  token: string;
}
