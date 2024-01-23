import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { redisStore } from 'cache-manager-ioredis-yet';
import { PrometheusModule } from '@willsoto/nestjs-prometheus';
import * as Joi from 'joi';

const DECIMAL_RANGE_0_TO_1_REGEXP = /^(?:0*(?:\.\d+)?|1(\.0*)?)$/;
const DEFAULT_CACHE_TTL_MS = 1000 * 60; // 1 minute

const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  DATABASE_URL: Joi.string().required(),

  REDIS_HOST: Joi.string().required(),
  REDIS_PORT: Joi.number().default(6379),
  REDIS_USERNAME: Joi.string(),
  REDIS_PASSWORD: Joi.string(),

  DISK_THRESHOLD_PERCENT: Joi.string().regex(DECIMAL_RANGE_0_TO_1_REGEXP),
  MEMORY_THRESHOLD_MB: Joi.string().regex(/^\d+$/),

  LEMON_SQUEEZY_SIGNING_SECRET: Joi.string().required(),
  LEMON_SQUEEZY_API_KEY: Joi.string().required(),

  POSTMARK_SERVER_TOKEN: Joi.string().required(),

  OPEN_EXCHANGE_RATES_API_KEY: Joi.string().required(),
});

export function loadGlobalModules() {
  return [
    PrometheusModule.register(),
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: ['.env.production', '.env.development'],
      validationSchema,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        url: configService.getOrThrow<string>('DATABASE_URL'),
        type: 'postgres',
        autoLoadEntities: true,
        synchronize:
          configService.getOrThrow<string>('NODE_ENV') !== 'production',
      }),
      inject: [ConfigService],
    }),
    // 100 requests per minute
    ThrottlerModule.forRoot([
      {
        ttl: 60_000,
        limit: 100,
      },
    ]),
    CacheModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        store: redisStore,
        host: configService.getOrThrow<string>('REDIS_HOST'),
        port: configService.getOrThrow<number>('REDIS_PORT'),
        username: configService.get<string>('REDIS_USERNAME'),
        password: configService.get<string>('REDIS_PASSWORD'),
        family: 6,
        ttl: DEFAULT_CACHE_TTL_MS,
        isGlobal: true,
      }),
      inject: [ConfigService],
    }),
  ];
}
