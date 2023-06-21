import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HttpModule } from '@nestjs/axios';
import { LicensesService } from './licenses.service';
import { License } from './entities/license.entity';
import { LicensesController } from './licenses.controller';

@Module({
  imports: [TypeOrmModule.forFeature([License]), HttpModule],
  exports: [TypeOrmModule],
  providers: [LicensesService],
  controllers: [LicensesController],
})
export class LicensesModule {}
