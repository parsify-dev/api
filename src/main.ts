import { NestFactory } from '@nestjs/core';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import helmet from '@fastify/helmet';
import metricsPlugin from 'fastify-metrics';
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

  await app.register(metricsPlugin);
  await app.register(helmet);

  await app.listen(3000, '0.0.0.0');
}

bootstrap();
