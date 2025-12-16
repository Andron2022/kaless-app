import {BelongsToMany, Column, DataType, Model, Table} from "sequelize-typescript";
import {ApiProperty} from "@nestjs/swagger";
import {UserRole} from "./user-role.model";
import {User} from "../users/users.model";

// содержит только те поля, которых достаточно для создания объекта из этого класса
interface RoleCreateAttrs {
    value: string;
    description: string;
    }

@Table({tableName: 'roles'})
export class Role extends Model<Role, RoleCreateAttrs> {
    
    @ApiProperty({ example: '1', description: 'Уникальный идентификатор' })
    @Column({type: DataType.INTEGER, primaryKey: true, autoIncrement: true})
    declare id: number;

    @ApiProperty({ example: 'ADMIN', description: 'Значение роли пользователя' })
    @Column({type: DataType.STRING, unique: true, allowNull: false})
    declare value: string;
    
    @ApiProperty({ example: 'Администратор', description: 'Описание роли' })
    @Column({type: DataType.STRING, allowNull: false})
    declare description: string;
    
    @BelongsToMany(() => User, () => UserRole)
    declare users: User[];
    
}