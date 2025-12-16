import {forwardRef, Module} from '@nestjs/common';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import {UsersModule} from "../users/users.module";
import {JwtModule} from "@nestjs/jwt";

@Module({
  controllers: [AuthController],
  providers: [AuthService],
  imports: [
      // Для предотвращения кольцевой зависимости мы импорты модулей оборачиваем в функцию
      forwardRef(() => UsersModule),
      JwtModule.register({
        secret: process.env.PRIVATE_KEY || 'SECRET',
        signOptions: {
            expiresIn: '24h' // время жизни токена
        }
      })
  ],
  exports: [
      AuthService,
      JwtModule
  ]
})
export class AuthModule {}
