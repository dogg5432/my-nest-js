import { Test, TestingModule } from '@nestjs/testing';
import { MobileNumberController } from './mobile-number.controller';
import { MobileNumberService } from './mobile-number.service';

describe('MobileNumberController', () => {
  let controller: MobileNumberController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [MobileNumberController],
      providers: [MobileNumberService],
    }).compile();

    controller = module.get<MobileNumberController>(MobileNumberController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
