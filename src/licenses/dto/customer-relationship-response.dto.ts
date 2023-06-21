import { IsString } from 'class-validator';
import { Type } from 'class-transformer';

class Attributes {
  @IsString()
  country: string;
}

class Data {
  @Type(() => Attributes)
  attributes: Attributes;
}

export class CustomerRelationshipResponseDto {
  @Type(() => Data)
  data: Data;
}
