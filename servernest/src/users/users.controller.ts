import {Body, Controller, Get, Post, UseGuards} from '@nestjs/common';
import {CreateUserDto} from "./dto/create-user.dto";
import {UsersService} from "./users.service";
import {ApiOperation, ApiResponse, ApiTags} from "@nestjs/swagger";
import {User} from "./users.model";
import {JwtAuthGuard} from "../auth/jwt-auth.guard";

@ApiTags('Пользователи')
@Controller('users')
export class UsersController {
    
    constructor(private usersService: UsersService) {}
    // документирование эндпоинтов через swagger
    @ApiOperation({ summary: 'Создание пользователя'})
    @ApiResponse({ status: 200, type: User })
    
    @Post()
    create(@Body() userDto: CreateUserDto) {
        return this.usersService.createUser(userDto); // вызываем ф-ю createUser у сервиса который инъектировали в контроллер и туда передаем userDto который получаем в теле запроса
    }
    
    // документирование эндпоинтов через swagger
    @ApiOperation({ summary: 'Получение данных всех пользователей'})
    @ApiResponse({ status: 200, type: [User] })
    
    @UseGuards(JwtAuthGuard)
    @Get()
    getAll() {
        return this.usersService.getAllUser()
    }
    
    
}
