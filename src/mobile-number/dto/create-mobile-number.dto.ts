import { IsString, IsNotEmpty } from 'class-validator';

export class CreateMobileNumberDto {
  @IsString()
  @IsNotEmpty()
  mobileNo: string;

  @IsString()
  @IsNotEmpty()
  serialNo: string;
}
