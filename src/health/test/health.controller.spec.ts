import { Test, TestingModule } from '@nestjs/testing';
import { HealthController } from '../health.controller';
import { TerminusModule } from '@nestjs/terminus';
import { loadGlobalModules } from '../../shared/load-global-modules';

describe('HealthController', () => {
  let controller: HealthController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [...loadGlobalModules(), TerminusModule],
      controllers: [HealthController],
    }).compile();

    controller = module.get<HealthController>(HealthController);
  });

  it('should return a successful status check', async () => {
    expect(await controller.check()).toMatchInlineSnapshot(`
      {
        "details": {
          "database": {
            "status": "up",
          },
          "memory_heap": {
            "status": "up",
          },
          "redis": {
            "status": "up",
          },
          "storage": {
            "status": "up",
          },
        },
        "error": {},
        "info": {
          "database": {
            "status": "up",
          },
          "memory_heap": {
            "status": "up",
          },
          "redis": {
            "status": "up",
          },
          "storage": {
            "status": "up",
          },
        },
        "status": "ok",
      }
    `);
  });
});
