import { IsBoolean, IsInt, IsString, Max, Min } from 'class-validator';

export class CreateModifierGroupDto {
  @IsString()
  name!: string;

  @IsInt()
  @Min(0)
  minSelect!: number;

  @IsInt()
  @Min(0)
  @Max(99)
  maxSelect!: number;

  @IsBoolean()
  required!: boolean;

  @IsBoolean()
  isActive!: boolean;
}

export class CreateModifierOptionDto {
  @IsString()
  name!: string;

  @IsInt()
  priceDelta!: number;

  @IsBoolean()
  isActive!: boolean;
}
