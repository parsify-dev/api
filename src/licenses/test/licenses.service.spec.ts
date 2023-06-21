import { Test, TestingModule } from '@nestjs/testing';
import { loadGlobalModules } from '../../shared/loadGlobalModules';
import { LicensesService } from '../licenses.service';
import { License } from '../entities/license.entity';
import { getRepositoryToken } from '@nestjs/typeorm';

const EXAMPLE_DATE = new Date('2020-12-29 15:16');
const EXAMPLE_LICENSE: License = {
  key: 'abc',
  email: 'example@example.com',
  isStudentDiscount: false,
  dateOfPurchase: EXAMPLE_DATE,
  country: 'PL',
};

describe('LicensesService', () => {
  let service: LicensesService;

  beforeEach(async () => {
    vi.restoreAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      imports: loadGlobalModules(),
      providers: [
        LicensesService,
        {
          provide: getRepositoryToken(License),
          useValue: {
            findOneBy: vi.fn(() => EXAMPLE_LICENSE),
          },
        },
      ],
    }).compile();

    service = module.get<LicensesService>(LicensesService);
  });

  it('catches request errors when fetching the customer relationship', async () => {
    expect(await service.findOne('')).toMatchObject(EXAMPLE_LICENSE);
  });
});
