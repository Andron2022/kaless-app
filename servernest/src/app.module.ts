import { Module } from '@nestjs/common';
import {SequelizeModule} from "@nestjs/sequelize";
import { UsersModule } from './users/users.module';
import {ConfigModule} from "@nestjs/config";
import * as process from "node:process";
import {User} from "./users/users.model";
import { RolesService } from './roles/roles.service';
import { RolesController } from './roles/roles.controller';
import { RolesModule } from './roles/roles.module';
import {Role} from "./roles/roles.model";
import {UserRole} from "./roles/user-role.model";
import { AuthModule } from './auth/auth.module';
import { ProductsModule } from './products/products.module';
import { ProductInfoModule } from './product_info/product_info.module';
import { BasketModule } from './basket/basket.module';

@Module({
    controllers: [],
    providers: [],
    // В это свойство добавляем все необходимые модули
    imports: [
        ConfigModule.forRoot({
            envFilePath: `.${process.env.NODE_ENV}.env`,
        }),
        SequelizeModule.forRoot({
            dialect: 'postgres',
            host: process.env.POSTGRES_HOST,
            port: Number(process.env.POSTGRESS_PORT),
            username: process.env.POSTGRES_USER,
            password: process.env.POSTGRESS_PASSWORD,
            database: process.env.POSTGRES_DB,
            models: [User, Role, UserRole],
            autoLoadModels: true, // что бы seq... создавал таблицы в БД на базе моделей
        }),
        UsersModule,
        RolesModule,
        AuthModule,
        ProductsModule,
        ProductInfoModule,
        BasketModule,
    ]
})
export class AppModule {}
