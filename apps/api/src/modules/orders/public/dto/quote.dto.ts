import { Type } from 'class-transformer';
import { IsArray, IsISO8601, IsOptional, IsString, Min, ValidateNested, IsInt } from 'class-validator';

class QuoteItemDto {
  @IsString()
  menuItemId!: string;

  @IsInt()
  @Min(1)
  quantity!: number;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  modifierOptionIds?: string[];
}

export class QuoteDto {
  @IsString()
  restaurantId!: string;

  @IsISO8601()
  pickupAt!: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => QuoteItemDto)
  items!: QuoteItemDto[];

  @IsOptional()
  @IsString()
  note?: string;
}
