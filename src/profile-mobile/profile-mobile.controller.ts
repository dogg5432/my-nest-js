import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ProfileMobileService } from './profile-mobile.service';
import { CreateProfileMobileDto } from './dto/create-profile-mobile.dto';
import { UpdateProfileMobileDto } from './dto/update-profile-mobile.dto';

@Controller('profile-mobile')
export class ProfileMobileController {
  constructor(private readonly profileMobileService: ProfileMobileService) {}

  @Post()
  create(@Body() createProfileMobileDto: CreateProfileMobileDto) {
    return this.profileMobileService.create(createProfileMobileDto);
  }

  @Get()
  findAll() {
    return this.profileMobileService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.profileMobileService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateProfileMobileDto: UpdateProfileMobileDto) {
    return this.profileMobileService.update(+id, updateProfileMobileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.profileMobileService.remove(+id);
  }
}
