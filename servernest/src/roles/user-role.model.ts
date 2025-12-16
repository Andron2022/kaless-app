// содержит только те поля, которых достаточно для создания объекта из этого класса
import {Column, DataType, ForeignKey, Model, Table} from "sequelize-typescript";
import {User} from "../users/users.model";
import {Role} from "./roles.model";

@Table({tableName: 'users_roles', createdAt: false, updatedAt: false})
export class UserRole extends Model<UserRole> {
    
    @Column({type: DataType.INTEGER, primaryKey: true, autoIncrement: true})
    declare id: number;
    
    @ForeignKey(() => User)
    @Column({type: DataType.INTEGER, allowNull: false})
    declare userId: number;
    
    @ForeignKey(() => Role)
    @Column({type: DataType.INTEGER, allowNull: false})
    declare roleId: number;
    
}