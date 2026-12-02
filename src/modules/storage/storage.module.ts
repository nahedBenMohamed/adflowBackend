import { Module, forwardRef } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import { TypeOrmModule } from '@nestjs/typeorm';

import { IAMModule } from '@/modules/iam/iam.module';

import storageConfig from './config/storage.config';
import { FileInfo } from './entities/file-info.entity';
import { LocalStorageProvider } from './providers/local-storage.provider';
import { StorageService } from './storage.service';
import { StorageUrlService } from './storage-url.service';
import { StorageController } from './storage.controller';
import { StoragePublicController } from './storage-public.controller';

@Module({
  imports: [
    MulterModule.register(),
    ConfigModule.forFeature(storageConfig),
    TypeOrmModule.forFeature([FileInfo]),
    forwardRef(() => IAMModule),
  ],
  providers: [StorageService, StorageUrlService, LocalStorageProvider],
  controllers: [StorageController, StoragePublicController],
  exports: [StorageService, StorageUrlService],
})
export class StorageModule {}
