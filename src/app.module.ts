import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MobileNumberModule } from './mobile-number/mobile-number.module';
import { MongooseModule } from '@nestjs/mongoose';
import { ProfileMobileModule } from './profile-mobile/profile-mobile.module';

@Module({
  imports: [
    MobileNumberModule,
    MongooseModule.forRoot(
      'mongodb://admin:example123@ac-de43mzi-shard-00-00.hsgqtrt.mongodb.net:27017,ac-de43mzi-shard-00-01.hsgqtrt.mongodb.net:27017,ac-de43mzi-shard-00-02.hsgqtrt.mongodb.net:27017/?ssl=true&replicaSet=atlas-yh2lhy-shard-0&authSource=admin&appName=AtlasCluster',
    ),
    ProfileMobileModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
