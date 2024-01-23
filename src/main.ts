import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from '@fastify/helmet';
import metrics from 'fastify-metrics';
import { join } from 'path';

export async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
    {
      rawBody: true,
    },
  );

  app.setGlobalPrefix('api');

  app.useGlobalPipes(new ValidationPipe());
  app.useStaticAssets({ root: join(__dirname, '..', 'client') });

  app.enableShutdownHooks();

  // @ts-expect-error Unknown type error
  await app.register(helmet);
  // @ts-expect-error Unknown type error
  await app.register(metrics, { endpoint: '/api/metrics' });

  await app.listen(3000, '0.0.0.0');
}

bootstrap();
