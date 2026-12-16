import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OrdersModule } from './modules/orders/orders.module';
import { InvoicesModule } from './modules/invoices/invoices.module';
import { CustomersModule } from './modules/customers/customers.module';
import { ProductsModule } from './modules/products/products.module';
// AUTO-GENERATED-IMPORTS

@Module({
  imports: [
    OrdersModule,
    InvoicesModule,
    CustomersModule,
    ProductsModule,
    // AUTO-GENERATED-MODULES
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
