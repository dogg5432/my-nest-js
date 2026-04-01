import { Injectable } from '@nestjs/common';
import { CreateProfileMobileDto } from './dto/create-profile-mobile.dto';
import { UpdateProfileMobileDto } from './dto/update-profile-mobile.dto';

@Injectable()
export class ProfileMobileService {
  create(createProfileMobileDto: CreateProfileMobileDto) {
    return 'This action adds a new profileMobile';
  }

  findAll() {
    return `This action returns all profileMobile`;
  }

  findOne(id: string) {
    return `This action returns a #${id} profileMobile`;
  }

  update(id: number, updateProfileMobileDto: UpdateProfileMobileDto) {
    return `This action updates a #${id} profileMobile`;
  }

  remove(id: number) {
    return `This action removes a #${id} profileMobile`;
  }
}
