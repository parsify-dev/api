import { Module } from '@nestjs/common';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { StatusModule } from './status/status.module';
import { FeedbackModule } from './feedback/feedback.module';
import { ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { HealthModule } from './health/health.module';
import { loadGlobalModules } from './shared/load-global-modules';
import { RatesModule } from './rates/rates.module';

@Module({
  imports: [
    ...loadGlobalModules(),
    StatusModule,
    FeedbackModule,
    HealthModule,
    RatesModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: CacheInterceptor,
    },
  ],
})
export class AppModule {}
