import { IsEmail, IsOptional, IsString } from 'class-validator'

export class CreateUserDTO {
  @IsEmail()
  email: string
  @IsString()
  password_hash: string
  @IsString()
  full_name: string
  @IsString()
  @IsOptional()
  phone?: string
  @IsString()
  @IsOptional()
  avatar_url?: string
}