import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { Test } from '@nestjs/testing';
import { AppModule } from '../src/app.module';
import { join } from 'path';

describe('AppController (e2e)', () => {
  let app: NestFastifyApplication;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = module.createNestApplication<NestFastifyApplication>(
      new FastifyAdapter(),
    );

    app.useStaticAssets({ root: join(__dirname, '..', 'client') });

    await app.init();
  });

  it(`/GET`, () => {
    return app
      .inject({
        method: 'GET',
        url: '/',
      })
      .then(({ payload }) =>
        expect(payload).toMatch(
          'This is the API used by Parsify&reg; to perform various tasks, including license validation, purchase notifications and more.',
        ),
      );
  });

  afterEach(async () => {
    await app.close();
  });
});
