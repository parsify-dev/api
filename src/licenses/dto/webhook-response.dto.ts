import { IsEmail, IsString, IsUrl, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

class Attributes {
  @IsString()
  key: string;

  @IsEmail()
  user_email: string;

  @IsDate()
  created_at: Date;
}

class Links {
  @IsUrl()
  related: string;
}

class Relationship {
  @Type(() => Links)
  links: Links;
}

class Relationships {
  @Type(() => Relationship)
  customer: Relationship;

  @Type(() => Relationship)
  order: Relationship;
}

class Data {
  @Type(() => Attributes)
  attributes: Attributes;

  @Type(() => Relationships)
  relationships: Relationships;
}

export class WebhookResponseDto {
  @Type(() => Data)
  data: Data;
}
