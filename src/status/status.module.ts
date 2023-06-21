import { Module } from '@nestjs/common';
import { StatusController } from './status.controller';
import { LicensesModule } from '../licenses/licenses.module';
import { LicensesService } from '../licenses/licenses.service';

@Module({
  imports: [LicensesModule],
  providers: [LicensesService],
  controllers: [StatusController],
})
export class StatusModule {}
