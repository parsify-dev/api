import { Test, TestingModule } from '@nestjs/testing';
import { loadGlobalModules } from '../../shared/load-global-modules';
import { StatusController } from '../status.controller';
import { LicensesModule } from '../../licenses/licenses.module';
import { LicensesService } from '../../licenses/licenses.service';
import { License } from '../../licenses/entities/license.entity';

describe('StatusController', () => {
  let controller: StatusController;
  let findOneMock: LicensesService['findOne'];

  beforeEach(async () => {
    vi.restoreAllMocks();

    findOneMock = vi.fn(async (key) => {
      if (key === 'test') {
        return {} as License;
      }

      return null;
    });

    const module: TestingModule = await Test.createTestingModule({
      imports: [...loadGlobalModules(), LicensesModule],
      controllers: [StatusController],
      providers: [
        {
          provide: LicensesService,
          useValue: {
            findOne: findOneMock,
          },
        },
      ],
    }).compile();

    controller = module.get<StatusController>(StatusController);
  });

  it('validates license keys', async () => {
    expect(await controller.findOne('test')).toMatchInlineSnapshot(`
      {
        "valid": true,
      }
    `);

    expect(findOneMock).toHaveBeenCalledWith('test');

    expect(await controller.findOne('')).toMatchInlineSnapshot(`
      {
        "valid": false,
      }
    `);
  });
});
