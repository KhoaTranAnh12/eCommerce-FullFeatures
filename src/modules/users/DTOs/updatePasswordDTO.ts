import { IsEmail, IsString, MinLength, MaxLength } from "class-validator"

export class UpdatePasswordDTO {

  @IsEmail()
  email: string

  @IsString()
  @MinLength(6)
  @MaxLength(50)
  oldPassword: string

  @IsString()
  @MinLength(6)
  @MaxLength(50)
  newPassword: string
}