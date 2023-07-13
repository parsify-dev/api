import { Controller, Get } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  HealthCheckService,
  TypeOrmHealthIndicator,
  HealthCheck,
  DiskHealthIndicator,
  MemoryHealthIndicator,
  MicroserviceHealthIndicator,
} from '@nestjs/terminus';
import { Transport } from '@nestjs/microservices';

@Controller('health')
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: TypeOrmHealthIndicator,
    private readonly microservice: MicroserviceHealthIndicator,
    private readonly disk: DiskHealthIndicator,
    private readonly memory: MemoryHealthIndicator,
    private readonly configService: ConfigService,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    const diskThresholdPercent = this.configService.getOrThrow<string>(
      'DISK_THRESHOLD_PERCENT',
    );
    const memoryThresholdMb = this.configService.getOrThrow<string>(
      'MEMORY_THRESHOLD_MB',
    );

    return this.health.check([
      () => this.db.pingCheck('database'),
      () =>
        this.microservice.pingCheck('redis', {
          transport: Transport.REDIS,
          options: {
            host: this.configService.getOrThrow<string>('REDIS_HOST'),
            port: this.configService.getOrThrow<number>('REDIS_PORT'),
            username: this.configService.get<string>('REDIS_USERNAME'),
            password: this.configService.get<string>('REDIS_PASSWORD'),
            family: 6,
          },
        }),
      () =>
        this.disk.checkStorage('storage', {
          path: '/',
          thresholdPercent: +diskThresholdPercent,
        }),
      () =>
        this.memory.checkHeap('memory_heap', +memoryThresholdMb * 1024 * 1024),
    ]);
  }
}
