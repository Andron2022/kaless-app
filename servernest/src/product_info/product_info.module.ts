import { Module } from '@nestjs/common';
import { ProductInfoController } from './product_info.controller';
import { ProductInfoService } from './product_info.service';

@Module({
  controllers: [ProductInfoController],
  providers: [ProductInfoService]
})
export class ProductInfoModule {}
