import {Body, Controller, Post} from '@nestjs/common';
import {ApiTags} from "@nestjs/swagger";
import {CreateUserDto} from "../users/dto/create-user.dto";
import {AuthService} from "./auth.service";

@ApiTags(('Аавторизация'))
@Controller('auth')
export class AuthController {
    
    // Делаем инъекцию сервиса из модуля
    constructor(private authService: AuthService) {
    }
    
    @Post('/login')
    login(@Body() userDto: CreateUserDto) { // из тела тела запроса принимает поля описанные в классе
        return this.authService.login(userDto)
    }
    
    @Post('/registration')
    registration(@Body() userDto: CreateUserDto) {
        return this.authService.registration(userDto)
    }
}
