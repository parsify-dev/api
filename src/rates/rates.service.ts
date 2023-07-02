import { BadGatewayException, Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import type { AxiosError } from 'axios';

import { catchError, firstValueFrom } from 'rxjs';
import { ConfigService } from '@nestjs/config';
import { OpenExchangeRatesApiResponseDto } from './dto/open-exchange-rates-api-response.dto';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';

@Injectable()
export class RatesService {
  constructor(
    private readonly configService: ConfigService,
    private readonly httpService: HttpService,
  ) {}

  async getAll() {
    const apiKey = this.configService.getOrThrow<string>(
      'OPEN_EXCHANGE_RATES_API_KEY',
    );

    const { data } = await firstValueFrom(
      this.httpService
        .get<OpenExchangeRatesApiResponseDto>(
          `https://openexchangerates.org/api/latest.json?app_id=${apiKey}`,
        )
        .pipe(
          catchError((error: AxiosError) => {
            throw new BadGatewayException(error.message);
          }),
        ),
    );
    const dataInstance = plainToInstance(OpenExchangeRatesApiResponseDto, data);

    const errors = await validate(dataInstance, {
      skipMissingProperties: true,
    });

    if (errors.length > 0) {
      throw new BadGatewayException(errors);
    }

    return data.rates;
  }
}
