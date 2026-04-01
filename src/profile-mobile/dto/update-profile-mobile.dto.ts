import { PartialType } from '@nestjs/mapped-types';
import { CreateProfileMobileDto } from './create-profile-mobile.dto';

export class UpdateProfileMobileDto extends PartialType(
  CreateProfileMobileDto,
) {}
