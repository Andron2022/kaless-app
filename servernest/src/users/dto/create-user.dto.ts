import {ApiOperation, ApiProperty} from "@nestjs/swagger";

export class CreateUserDto {
    @ApiProperty({ example: 'user@mail.ru', description: 'Почта' })
    readonly email: string;
    
    @ApiProperty({ example: 'df;srgls', description: 'Пароль' })
    readonly password: string;
}