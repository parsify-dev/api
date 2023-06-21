import {
  Controller,
  Post,
  Body,
  Request,
  RawBodyRequest,
  BadGatewayException,
} from '@nestjs/common';
import { WebhookResponseDto } from './dto/webhook-response.dto';
import { LicensesService } from './licenses.service';
import { HttpService } from '@nestjs/axios';
import type { AxiosError, AxiosRequestConfig } from 'axios';
import { FastifyRequest } from 'fastify';

import { catchError, firstValueFrom } from 'rxjs';
import validateSignature from './utils/validateSignature';
import { ConfigService } from '@nestjs/config';
import { OrderRelationshipResponseDto } from './dto/order-relationship-response.dto';
import { CustomerRelationshipResponseDto } from './dto/customer-relationship-response.dto';

@Controller('licenses')
export class LicensesController {
  constructor(
    private readonly licensesService: LicensesService,
    private readonly httpService: HttpService,
    private readonly configService: ConfigService,
  ) {}

  @Post()
  async create(
    @Request() request: RawBodyRequest<FastifyRequest>,
    @Body() webhookResponseDto: WebhookResponseDto,
  ) {
    const signingSecret = this.configService.getOrThrow<string>(
      'LEMON_SQUEEZY_SIGNING_SECRET',
    );

    validateSignature(request, signingSecret);

    const apiKey = this.configService.getOrThrow<string>(
      'LEMON_SQUEEZY_API_KEY',
    );

    const requestOptions: AxiosRequestConfig = {
      headers: {
        Accept: 'application/vnd.api+json',
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/vnd.api+json',
      },
    };

    const {
      data: { relationships, attributes },
    } = webhookResponseDto;

    const { data: customerRelationship } = await firstValueFrom(
      this.httpService
        .get<CustomerRelationshipResponseDto>(
          relationships.customer.links.related,
          requestOptions,
        )
        .pipe(
          catchError((error: AxiosError) => {
            throw new BadGatewayException(error.message);
          }),
        ),
    );

    const { data: orderRelationship } = await firstValueFrom(
      this.httpService
        .get<OrderRelationshipResponseDto>(
          relationships.order.links.related,
          requestOptions,
        )
        .pipe(
          catchError((error: AxiosError) => {
            throw new BadGatewayException(error.message);
          }),
        ),
    );

    const { sub_total } = orderRelationship.data.attributes;
    const { country } = customerRelationship.data.attributes;

    this.licensesService.create({
      key: attributes.key,
      email: attributes.user_email,
      dateOfPurchase: attributes.created_at,
      isStudentDiscount: sub_total < 3000,
      country,
    });

    return { message: 'OK' };
  }
}
