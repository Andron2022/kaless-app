import {BelongsToMany, Column, DataType, Model, Table} from "sequelize-typescript";
import {ApiProperty} from "@nestjs/swagger";
import {UserRole} from "../roles/user-role.model";
import {Role} from "../roles/roles.model";

// содержит только те поля, которых достаточно для создания объекта из этого класса
interface UserCreateAttrs {
    email: string;
    password: string;
    }

@Table({tableName: 'users'})
export class User extends Model<User, UserCreateAttrs> {
    
    @ApiProperty({ example: '1', description: 'Уникальный идентификатор' })
    @Column({type: DataType.INTEGER, primaryKey: true, autoIncrement: true})
    declare id: number;

    @ApiProperty({ example: 'mail@my.do', description: 'Уникальный почтовый ящик' })
    @Column({type: DataType.STRING, unique: true, allowNull: false})
    declare email: string;
    
    @ApiProperty({ example: 'kfldiorei7589485uhg', description: 'Пароль' })
    @Column({type: DataType.STRING, allowNull: false})
    declare password: string;
    
    @ApiProperty({ example: 'true', description: 'Пользователь забанен' })
    @Column({type: DataType.BOOLEAN, defaultValue: false})
    declare banned: boolean;
    
    @ApiProperty({ example: 'Спам', description: 'Причина блокировки пользователя' })
    @Column({type: DataType.STRING, allowNull: true})
    declare banReason: string;
    
    @BelongsToMany(() => Role, () => UserRole)
    declare roles: Role[];
}