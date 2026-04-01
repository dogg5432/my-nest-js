import { Injectable } from '@nestjs/common';
import { CreateMobileNumberDto } from './dto/create-mobile-number.dto';
import { InjectModel } from '@nestjs/mongoose';
import {
  MobileNumber,
  MobileNumberDocument,
} from './schema/mobile-number.schema';
import { Model } from 'mongoose';

@Injectable()
export class MobileNumberService {
  constructor(
    @InjectModel(MobileNumber.name)
    private readonly mobileNumberModel: Model<MobileNumberDocument>,
  ) {}

  async create(
    createMobileNumberDto: CreateMobileNumberDto,
  ): Promise<MobileNumberDocument> {
    const mobileNumber = new this.mobileNumberModel(createMobileNumberDto);
    return mobileNumber.save();
  }

  async findAll(): Promise<MobileNumberDocument[]> {
    const mobileNumbers = this.mobileNumberModel.find().exec();
    return mobileNumbers;
  }

  findOne(id: string): Promise<MobileNumberDocument | null> {
    const mobileNumber = this.mobileNumberModel.findById(id).exec();
    return mobileNumber;
  }
}
