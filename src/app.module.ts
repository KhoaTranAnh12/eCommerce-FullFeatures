import { Module } from '@nestjs/common';
import { UsersModule } from './modules/users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm'
import { User } from './modules/users/users.entity'
import { Address } from './modules/addresses/addresses.entity';
import { AddressesModule } from './modules/addresses/addresses.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ProductsModule } from './modules/products/products.module';
@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '0777111234',
      database: 'eCommerce',
      entities: [User,Address],
      synchronize: true
    }),
    UsersModule,
    AddressesModule,
    CategoriesModule,
    ProductsModule
  ]
})
export class AppModule {}
