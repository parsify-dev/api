import { FastifyRequest } from 'fastify';
import { RawBodyRequest } from '@nestjs/common';
import validateSignature from '../validateSignature';
import { createHmac } from 'crypto';

const SIGNING_SECRET = 'a-random-string';
const RAW_BODY = Buffer.from('');

const hmac = createHmac('sha256', SIGNING_SECRET);

// @ts-expect-error No time to properly type this
const EXAMPLE_REQUEST_OBJECT: RawBodyRequest<FastifyRequest> = {
  headers: {
    'x-signature': hmac.update(RAW_BODY).digest('hex'),
  },
  rawBody: RAW_BODY,
};

describe('validateSignature', () => {
  it('validates successfully', async () => {
    expect(() =>
      validateSignature(EXAMPLE_REQUEST_OBJECT, SIGNING_SECRET),
    ).not.toThrow();
  });

  it('throws when invalid signing EXAMPLE_REQUEST_OBJECT', async () => {
    expect(() =>
      validateSignature(EXAMPLE_REQUEST_OBJECT, 'hey'),
    ).toThrowErrorMatchingInlineSnapshot(
      `[ForbiddenException: Signatures don't match]`,
    );
  });

  it('throws when invalid no signature header', async () => {
    const mockRequestObject = {
      ...EXAMPLE_REQUEST_OBJECT,
      headers: {},
    };

    expect(() =>
      validateSignature(mockRequestObject, 'hey'),
    ).toThrowErrorMatchingInlineSnapshot(
      `[BadRequestException: Missing signature]`,
    );
  });

  it('throws when invalid no raw body', async () => {
    const mockRequestObject = {
      ...EXAMPLE_REQUEST_OBJECT,
      rawBody: undefined,
    };

    expect(() =>
      validateSignature(mockRequestObject, 'hey'),
    ).toThrowErrorMatchingInlineSnapshot(
      `[InternalServerErrorException: Missing raw request body]`,
    );
  });
});
