import { Controller, Get } from '@nestjs/common';

import { RatesService } from './rates.service';
import { CacheTTL } from '@nestjs/cache-manager';

const CACHE_TTL_MS = 1000 * 60 * 60 * 12; // 3 hours

@Controller('rates')
export class RatesController {
  constructor(private readonly ratesService: RatesService) {}

  @Get()
  @CacheTTL(CACHE_TTL_MS)
  async getCurrencyRates() {
    return this.ratesService.getAll();
  }
}
