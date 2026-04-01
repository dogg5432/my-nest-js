import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { MobileNumberService } from './mobile-number.service';
import { MobileNumberController } from './mobile-number.controller';
import {
  MobileNumberSchema,
  MobileNumber,
} from './schema/mobile-number.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: MobileNumber.name,
        schema: MobileNumberSchema,
      },
    ]),
  ],
  controllers: [MobileNumberController],
  providers: [MobileNumberService],
})
export class MobileNumberModule {}
