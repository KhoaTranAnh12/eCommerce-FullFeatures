import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, CreateDateColumn, Index } from "typeorm"
import { User } from "../users/users.entity"

export enum AddressType {
  HOME = 'home',
  OFFICE = 'office',
  OTHER = 'other'
}

@Index("idx_user_default", ["user_id", "is_default"])
@Entity("addresses")
export class Address {

  @PrimaryGeneratedColumn()
  address_id: number

  @Column()
  user_id: number

  @Index()
  @ManyToOne(() => User, user => user.addresses, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user: User

  @Column({ length: 100 })
  recipient_name: string

  @Column({ length: 10 })
  recipient_phone: string

  @Column({ length: 50 })
  province: string

  @Column({ length: 50 })
  district: string

  @Column({ length: 50 })
  ward: string

  @Column("text")
  street_address: string

  @Column({
    type: "enum",
    enum: AddressType,
    default: AddressType.HOME
  })
  address_type: AddressType

  @Column({ default: false })
  is_default: boolean

  @CreateDateColumn()
  created_at: Date
}