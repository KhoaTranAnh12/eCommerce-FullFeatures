
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, OneToMany } from 'typeorm'
import { Address } from '../addresses/addresses.entity'


export enum Role {
  ADMIN = 'admin',
  CUSTOMER = 'customer'
}

export enum UserStatus {
  ACTIVE = 'active',
  BLOCKED = 'blocked',
  PENDING = 'pending'
}

@Entity('users')
export class User {

  @PrimaryGeneratedColumn()
  user_id: number

  @Index()
  @Column({ unique: true})
  email: string

  @Column()
  password_hash: string

  @Column()
  full_name: string

  @Index()
  @Column({ nullable: true })
  phone: string

  @Column({ nullable: true })
  avatar_url: string

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.CUSTOMER
  })
  role: string

  @Column({
    type: 'enum',
    enum: UserStatus,
    default: UserStatus.PENDING
  })
  status: string

  @Column({ default: false })
  email_verified: boolean

  @CreateDateColumn()
  created_at: Date

  @UpdateDateColumn()
  updated_at: Date

  @Column({ nullable: true })
  last_login: Date

  @OneToMany(() => Address, address => address.user)
  addresses: Address[]
}