import { IsOptional, IsString, IsUrl, IsEnum, Length } from "class-validator"

export class UpdateUserDTO {

  @IsOptional()
  @IsString()
  @Length(2, 100)
  full_name?: string

  @IsOptional()
  @IsString()
  @Length(10, 15)
  phone?: string

  @IsOptional()
  @IsUrl()
  avatar_url?: string

  @IsOptional()
  @IsEnum(['active', 'blocked', 'pending'])
  status?: 'active' | 'blocked' | 'pending'
}