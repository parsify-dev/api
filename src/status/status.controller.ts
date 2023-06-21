import { Controller, Get, Param } from '@nestjs/common';
import { isNullish } from '../shared/is';
import { LicensesService } from '../licenses/licenses.service';

@Controller('status')
export class StatusController {
  constructor(private readonly licensesService: LicensesService) {}

  @Get(':key')
  async findOne(@Param('key') key: string) {
    const license = await this.licensesService.findOne(key);

    if (isNullish(license)) {
      return { valid: false };
    }

    return { valid: true };
  }
}
