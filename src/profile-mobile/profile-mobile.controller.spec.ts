import { Test, TestingModule } from '@nestjs/testing';
import { ProfileMobileController } from './profile-mobile.controller';
import { ProfileMobileService } from './profile-mobile.service';

describe('ProfileMobileController', () => {
  let controller: ProfileMobileController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProfileMobileController],
      providers: [ProfileMobileService],
    }).compile();

    controller = module.get<ProfileMobileController>(ProfileMobileController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
