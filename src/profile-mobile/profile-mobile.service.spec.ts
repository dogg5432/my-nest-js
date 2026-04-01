import { Test, TestingModule } from '@nestjs/testing';
import { ProfileMobileService } from './profile-mobile.service';

describe('ProfileMobileService', () => {
  let service: ProfileMobileService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProfileMobileService],
    }).compile();

    service = module.get<ProfileMobileService>(ProfileMobileService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
