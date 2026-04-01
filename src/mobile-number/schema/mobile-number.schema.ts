import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';
import { ProfileMobile } from 'src/profile-mobile/schema/profile-mobile.schema';

export type MobileNumberDocument = mongoose.HydratedDocument<MobileNumber>;

@Schema({
  collection: 'mobilenos',
  timestamps: true,
})
export class MobileNumber {
  @Prop({
    required: true,
    type: String,
  })
  mobileNo: string;

  @Prop({
    required: true,
    type: String,
  })
  serialNo: string;

  @Prop({
    required: true,
    type: Number,
    default: 0,
  })
  statusId: number;

  @Prop({
    type: mongoose.Schema.Types.ObjectId,
    ref: ProfileMobile.name,
  })
  profileMobile: ProfileMobile;
}

console.log('MobileNumber.name', MobileNumber.name);

export const MobileNumberSchema = SchemaFactory.createForClass(MobileNumber);
