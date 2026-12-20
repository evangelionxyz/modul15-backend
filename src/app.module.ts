import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AuthController } from './auth/auth.controller';
import { ItemsController } from './items/items.controller';

@Module({
  controllers: [AppController, AuthController, ItemsController],
})
export class AppModule {}
