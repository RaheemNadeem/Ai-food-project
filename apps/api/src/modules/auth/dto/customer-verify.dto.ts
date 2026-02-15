import { IsString, MinLength } from 'class-validator';

export class CustomerVerifyDto {
  @IsString()
  @MinLength(1)
  token!: string;
}
