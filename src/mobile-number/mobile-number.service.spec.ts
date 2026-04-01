import { Test, TestingModule } from '@nestjs/testing';
import { MobileNumberService } from './mobile-number.service';

describe('MobileNumberService', () => {
  let service: MobileNumberService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MobileNumberService],
    }).compile();

    service = module.get<MobileNumberService>(MobileNumberService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
