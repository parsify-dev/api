import { FastifyRequest } from 'fastify';
import { RawBodyRequest } from '@nestjs/common';
import validateSignature from '../validateSignature';
import { createHmac } from 'crypto';
import { createMock } from '@golevelup/ts-jest';

const SIGNING_SECRET = 'a-random-string';
const RAW_BODY = Buffer.from('');

const hmac = createHmac('sha256', SIGNING_SECRET);

const EXAMPLE_REQUEST_OBJECT = {
  headers: {
    'x-signature': hmac.update(RAW_BODY).digest('hex'),
  },
  rawBody: RAW_BODY,
};

const mockRequestObject = createMock<RawBodyRequest<FastifyRequest>>(
  EXAMPLE_REQUEST_OBJECT,
);

describe('validateSignature', () => {
  it('validates successfully', async () => {
    expect(() =>
      validateSignature(mockRequestObject, SIGNING_SECRET),
    ).not.toThrow();
  });

  it('throws when invalid signing secret', async () => {
    expect(() =>
      validateSignature(mockRequestObject, 'hey'),
    ).toThrowErrorMatchingInlineSnapshot(`"Signatures don't match"`);
  });

  it('throws when invalid no signature header', async () => {
    const mockRequestObject = createMock<RawBodyRequest<FastifyRequest>>({
      ...EXAMPLE_REQUEST_OBJECT,
      headers: {},
    });

    expect(() =>
      validateSignature(mockRequestObject, 'hey'),
    ).toThrowErrorMatchingInlineSnapshot(`"Missing signature"`);
  });

  it('throws when invalid no raw body', async () => {
    const mockRequestObject = createMock<RawBodyRequest<FastifyRequest>>({
      ...EXAMPLE_REQUEST_OBJECT,
      rawBody: undefined,
    });

    expect(() =>
      validateSignature(mockRequestObject, 'hey'),
    ).toThrowErrorMatchingInlineSnapshot(`"Missing raw request body"`);
  });
});
