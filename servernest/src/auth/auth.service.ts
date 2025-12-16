import {Body, HttpException, HttpStatus, Injectable, Post, UnauthorizedException} from '@nestjs/common';
import {CreateUserDto} from "../users/dto/create-user.dto";
import {UsersService} from "../users/users.service";
import {JwtService} from "@nestjs/jwt";
import * as bcrypt from 'bcryptjs'
import {User} from "../users/users.model";

@Injectable()
export class AuthService {
    
    constructor(private userService: UsersService, private jwtService: JwtService) {}
    
    async login(userDto: CreateUserDto) { // из тела тела запроса принимает поля описанные в классе
        const user = await this.validateUser(userDto);
        return this.generateToken(user);
    }
    
    async registration(userDto: CreateUserDto) {
        const candidate = await this.userService.getUsersByEmail(userDto.email);
        if (candidate) {
            // бросаем ошибку через класс ошибок реализованный в nest js
            throw new HttpException('Пользователь с таким именем уже зарегистрирован', HttpStatus.BAD_REQUEST);
        }
        const hashPassword = await bcrypt.hash(userDto.password, 5);
        // создаем пользователя НО в процессе создания разворачиваем в функцию создания userDto с перезаписью поля password помещая туда уже захэшированный пароль
        const user = await this.userService.createUser({...userDto, password: hashPassword});
        return this.generateToken(user);
    }
    
    private async generateToken(user: User) {
        const payload = {email: user.email, id: user.id, roles: user.roles };
        return {
            token: this.jwtService.sign(payload),
        }
    }
    
    private async validateUser(userDto: CreateUserDto) {
        const user = await this.userService.getUsersByEmail(userDto.email);
        if (user) {
        const passwordEquals = await bcrypt.compare(userDto.password, user.password);
        if (passwordEquals) {return user}
        throw new UnauthorizedException({message: 'Неверный пароль' })
        }
        throw new UnauthorizedException({message: 'Некорректный email' })
    }
    
}
