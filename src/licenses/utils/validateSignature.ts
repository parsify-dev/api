import {
  BadRequestException,
  ForbiddenException,
  InternalServerErrorException,
  RawBodyRequest,
} from '@nestjs/common';
import { timingSafeEqual, createHmac } from 'crypto';
import type { FastifyRequest } from 'fastify';
import { isNullish } from '../../shared/is';

export default function validateSignature(
  request: RawBodyRequest<FastifyRequest>,
  signingSecret: string,
) {
  if (!('x-signature' in request.headers)) {
    throw new BadRequestException('Missing signature');
  }

  if (isNullish(request.rawBody)) {
    throw new InternalServerErrorException('Missing raw request body');
  }

  const hmac = createHmac('sha256', signingSecret);
  const digest = Buffer.from(
    hmac.update(request.rawBody).digest('hex'),
    'utf8',
  );
  const signature = Buffer.from(
    request.headers['x-signature'] as string,
    'utf8',
  );

  if (!timingSafeEqual(digest, signature)) {
    throw new ForbiddenException("Signatures don't match");
  }
}
