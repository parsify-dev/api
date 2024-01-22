import { SpyInstance } from 'vitest';

import { Test, TestingModule } from '@nestjs/testing';
import { loadGlobalModules } from '../../shared/load-global-modules';
import { LicensesService } from '../licenses.service';
import { License } from '../entities/license.entity';
import { HttpService } from '@nestjs/axios';
import { LicensesController } from '../licenses.controller';
import { WebhookResponseDto } from '../dto/webhook-response.dto';
import { FastifyRequest } from 'fastify';
import { AxiosResponse } from 'axios';
import { of } from 'rxjs';
import { CustomerRelationshipResponseDto } from '../dto/customer-relationship-response.dto';
import { getRepositoryToken } from '@nestjs/typeorm';
import { produce } from 'immer';
import { RawBodyRequest } from '@nestjs/common';

vi.mock('../utils/validateSignature');

const EXAMPLE_DATE = new Date('2020-12-29 15:16');

const EXAMPLE_WEBHOOK_RESPONSE: WebhookResponseDto = {
  data: {
    attributes: {
      key: 'abc',
      user_email: 'example@example.com',
      created_at: EXAMPLE_DATE,
    },
    relationships: {
      customer: {
        links: {
          related: 'customer',
        },
      },
      order: {
        links: {
          related: 'order',
        },
      },
    },
  },
};

const EXAMPLE_CUSTOMER_RELATIONSHIP_RESPONSE: Partial<
  AxiosResponse<any, CustomerRelationshipResponseDto>
> = {
  data: {
    data: {
      attributes: {
        country: 'PL',
      },
    },
  },
};

function getExampleOrderRelationshipResponse(subTotal = 3000) {
  return {
    data: {
      data: {
        attributes: {
          sub_total: subTotal,
        },
      },
    },
  };
}

let createLicenseMock: SpyInstance<[payload: License], void>;

// @ts-expect-error No time to properly type this
const mockRequestObject: RawBodyRequest<FastifyRequest> = {
  headers: {
    'x-signature': 'a-random-string',
  },
  rawBody: Buffer.from(''),
};

beforeAll(() => {
  createLicenseMock = vi.spyOn(LicensesService.prototype, 'create');
});

afterAll(() => {
  vi.restoreAllMocks();
});

const httpServiceGetMock = vi.fn((url) => {
  if (url === 'customer') {
    return of(EXAMPLE_CUSTOMER_RELATIONSHIP_RESPONSE);
  }

  if (url === 'order-with-discount') {
    return of(getExampleOrderRelationshipResponse(1500));
  }

  if (url === 'error') {
    throw new Error('something went wrong');
  }

  return of(getExampleOrderRelationshipResponse());
});

describe('LicensesController', () => {
  let controller: LicensesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: loadGlobalModules(),

      controllers: [LicensesController],
      providers: [
        LicensesService,
        {
          provide: HttpService,
          useValue: {
            get: httpServiceGetMock,
          },
        },
        {
          provide: getRepositoryToken(License),
          useValue: {
            insert: vi.fn(),
            findOneBy: vi.fn(),
          },
        },
      ],
    }).compile();

    controller = module.get<LicensesController>(LicensesController);
  });

  it('creates a license', async () => {
    expect(await controller.create(mockRequestObject, EXAMPLE_WEBHOOK_RESPONSE))
      .toMatchInlineSnapshot(`
      {
        "message": "OK",
      }
    `);
    expect(createLicenseMock).toHaveBeenCalledWith({
      country: 'PL',
      dateOfPurchase: EXAMPLE_DATE,
      email: 'example@example.com',
      wasDiscounted: false,
      key: 'abc',
    });
  });

  it('creates a license with a student discount', async () => {
    await controller.create(
      mockRequestObject,
      produce(EXAMPLE_WEBHOOK_RESPONSE, (draft) => {
        draft.data.relationships.order.links.related = 'order-with-discount';
      }),
    );

    expect(createLicenseMock).toHaveBeenCalledWith({
      country: 'PL',
      dateOfPurchase: EXAMPLE_DATE,
      email: 'example@example.com',
      wasDiscounted: true,
      key: 'abc',
    });
  });

  it('catches request errors when fetching the order relationship', async () => {
    await expect(
      controller.create(
        mockRequestObject,
        produce(EXAMPLE_WEBHOOK_RESPONSE, (draft) => {
          draft.data.relationships.order.links.related = 'error';
        }),
      ),
    ).rejects.toThrowErrorMatchingInlineSnapshot(
      `[Error: something went wrong]`,
    );
  });

  it('catches request errors when fetching the customer relationship', async () => {
    await expect(
      controller.create(
        mockRequestObject,
        produce(EXAMPLE_WEBHOOK_RESPONSE, (draft) => {
          draft.data.relationships.customer.links.related = 'error';
        }),
      ),
    ).rejects.toThrowErrorMatchingInlineSnapshot(
      `[Error: something went wrong]`,
    );
  });
});
