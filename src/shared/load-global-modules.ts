import { CacheModule } from '@nestjs/cache-manager';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import * as Joi from 'joi';

const DECIMAL_RANGE_0_TO_1_REGEXP = /^(?:0*(?:\.\d+)?|1(\.0*)?)$/;
const DEFAULT_CACHE_TTL_MS = 1000 * 60; // 1 minute

const validationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  DATABASE_URL: Joi.string().required(),

  DISK_THRESHOLD_PERCENT: Joi.string().regex(DECIMAL_RANGE_0_TO_1_REGEXP),
  MEMORY_THRESHOLD_MB: Joi.string().regex(/^\d+$/),

  LEMON_SQUEEZY_SIGNING_SECRET: Joi.string().required(),
  LEMON_SQUEEZY_API_KEY: Joi.string().required(),

  POSTMARK_SERVER_TOKEN: Joi.string().required(),

  OPEN_EXCHANGE_RATES_API_KEY: Joi.string().required(),
});

export function loadGlobalModules() {
  return [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true,
      envFilePath: ['.env.production', '.env.development'],
      validationSchema,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        url: configService.getOrThrow('DATABASE_URL'),
        type: 'postgres',
        autoLoadEntities: true,
        synchronize: configService.getOrThrow('NODE_ENV') !== 'production',
      }),
      inject: [ConfigService],
    }),
    // 100 requests per minute
    ThrottlerModule.forRoot({
      ttl: 60,
      limit: 100,
    }),
    CacheModule.register({
      ttl: DEFAULT_CACHE_TTL_MS,
      isGlobal: true,
    }),
  ];
}
