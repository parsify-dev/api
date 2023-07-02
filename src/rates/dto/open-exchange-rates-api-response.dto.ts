import { IsInt, IsString, IsObject } from 'class-validator';

export class OpenExchangeRatesApiResponseDto {
  @IsString()
  disclaimer: string;

  @IsString()
  license: string;

  @IsInt()
  timestamp: number;

  @IsString()
  base: 'USD';

  @IsObject()
  rates: Record<string, number>;
}
