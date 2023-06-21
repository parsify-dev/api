import { IsString, IsBoolean } from 'class-validator';

export class CreateFeedbackDto {
  @IsString()
  message: string;

  @IsString()
  sender = '[not provided]';

  @IsString()
  sheet: string;

  @IsBoolean()
  sentFromParsify: boolean;
}
