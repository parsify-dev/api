import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { License } from './entities/license.entity';

@Injectable()
export class LicensesService {
  constructor(
    @InjectRepository(License)
    private licensesRepository: Repository<License>,
  ) {}

  findOne(key: string): Promise<License | null> {
    return this.licensesRepository.findOneBy({ key });
  }

  create(payload: License): void {
    this.licensesRepository.insert(payload);
  }
}
