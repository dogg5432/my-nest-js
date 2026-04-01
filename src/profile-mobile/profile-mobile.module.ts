import { Module } from '@nestjs/common';
import { ProfileMobileService } from './profile-mobile.service';
import { ProfileMobileController } from './profile-mobile.controller';

@Module({
  controllers: [ProfileMobileController],
  providers: [ProfileMobileService],
})
export class ProfileMobileModule {}
