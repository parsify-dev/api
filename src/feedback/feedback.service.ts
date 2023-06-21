import { Injectable, BadGatewayException } from '@nestjs/common';
import { ServerClient } from 'postmark';
import { CreateFeedbackDto } from './dto/create-feedback.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class FeedbackService {
  #client: ServerClient;

  constructor(private configService: ConfigService) {
    this.#client = new ServerClient(
      this.configService.getOrThrow<string>('POSTMARK_SERVER_TOKEN'),
    );
  }

  async create({ message, sender, sheet }: CreateFeedbackDto) {
    try {
      await this.#client.sendEmail({
        From: 'feedback@parsify.app',
        To: 'feedback@parsify.app',
        Subject: 'User feedback',
        TextBody: `## Feedback\n\n${message}\n\n## Context\n\n${sheet}\n\n## Contact details\n\n${sender}`,
      });

      return { message: 'OK' };
    } catch (error) {
      throw new BadGatewayException(error);
    }
  }
}
