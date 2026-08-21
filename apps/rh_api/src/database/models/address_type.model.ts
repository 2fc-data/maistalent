import { Table, Column, Model, DataType } from 'sequelize-typescript';

@Table({
  tableName: 'address_types',
  timestamps: true,
  underscored: true,
})
export class AddressType extends Model {
  @Column({
    type: DataType.INTEGER.UNSIGNED,
    autoIncrement: true,
    primaryKey: true,
  })
  declare id: number;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING(50),
    allowNull: true,
  })
  declare code: string;
}
