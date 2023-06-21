import { IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

class Attributes {
  @IsNumber()
  sub_total: number;
}

class Data {
  @Type(() => Attributes)
  attributes: Attributes;
}

export class OrderRelationshipResponseDto {
  @Type(() => Data)
  data: Data;
}
