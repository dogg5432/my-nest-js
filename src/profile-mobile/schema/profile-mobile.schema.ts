import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import * as mongoose from 'mongoose';

export type profileMobileDocument = mongoose.HydratedDocument<ProfileMobile>;

@Schema()
export class ProfileMobile {
  @Prop({
    required: true,
    type: String,
  })
  statusId: number;
  @Prop({
    type: Date
  })
  registerSuccessDate: Date;
}

export const ProfileMobileSchema = SchemaFactory.createForClass(ProfileMobile);