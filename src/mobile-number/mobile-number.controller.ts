import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { MobileNumberService } from './mobile-number.service';
import { CreateMobileNumberDto } from './dto/create-mobile-number.dto';

@Controller('mobile-number')
export class MobileNumberController {
  constructor(private readonly mobileNumberService: MobileNumberService) {}

  @Post()
  create(@Body() createMobileNumberDto: CreateMobileNumberDto) {
    return this.mobileNumberService.create(createMobileNumberDto);
  }

  @Get()
  findAll() {
    return this.mobileNumberService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.mobileNumberService.findOne(id);
  }
}
