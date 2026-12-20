import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrdersModule } from './modules/orders/orders.module';
import { WalletsModule } from './modules/wallets/wallets.module';
// AUTO-GENERATED-IMPORTS

@Module({
  imports: [
    OrdersModule,
    WalletsModule,
    // AUTO-GENERATED-MODULES
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
