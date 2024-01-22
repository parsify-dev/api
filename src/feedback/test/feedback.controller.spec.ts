import { Test, TestingModule } from '@nestjs/testing';
import { loadGlobalModules } from '../../shared/load-global-modules';
import { FeedbackController } from '../feedback.controller';
import { CreateFeedbackDto } from '../dto/create-feedback.dto';
import * as Postmark from 'postmark';
import { FeedbackService } from '../feedback.service';

const EXAMPLE_MESSAGE: CreateFeedbackDto = {
  message: 'Hello, world!',
  sender: '@xxczaki',
  sheet: '1 + 3',
  sentFromParsify: true,
};

vi.mock('postmark');

const sendEmailMock = vi.mocked(Postmark.ServerClient.prototype.sendEmail);

describe('FeedbackController', () => {
  let controller: FeedbackController;

  beforeEach(async () => {
    vi.restoreAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      imports: loadGlobalModules(),
      controllers: [FeedbackController],
      providers: [FeedbackService],
    }).compile();

    controller = module.get<FeedbackController>(FeedbackController);
  });

  it('sends a message successfuly', async () => {
    const { message } = await controller.create(EXAMPLE_MESSAGE);

    expect(message).toMatchInlineSnapshot(`"OK"`);
    expect(sendEmailMock).toHaveBeenCalledWith({
      From: 'feedback@parsify.app',
      Subject: 'User feedback',
      TextBody: `
## Feedback

Hello, world!

## Context

1 + 3

## Contact details

@xxczaki
    `.trim(),
      To: 'feedback@parsify.app',
    });
  });

  it('throws when unable to send the message', async () => {
    sendEmailMock.mockImplementation(() => {
      throw 'error';
    });

    await expect(
      controller.create(EXAMPLE_MESSAGE),
    ).rejects.toThrowErrorMatchingInlineSnapshot(
      `[BadGatewayException: error]`,
    );
  });
});
