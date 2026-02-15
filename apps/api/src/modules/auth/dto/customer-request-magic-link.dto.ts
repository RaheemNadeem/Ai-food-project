import { IsEmail } from 'class-validator';

export class CustomerRequestMagicLinkDto {
  @IsEmail()
  email!: string;
}
