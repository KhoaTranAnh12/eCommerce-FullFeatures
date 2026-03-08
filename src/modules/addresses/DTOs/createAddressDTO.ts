import { IsNumber, IsString } from "class-validator"
import { AddressType } from "../addresses.entity"

export class CreateAddressDTO {
  @IsNumber()
  user_id: number
  @IsString()
  recipient_name: string
  @IsString()
  recipient_phone: string
  @IsString()
  province: string
  @IsString()
  district: string
  @IsString()
  ward: string
  @IsString()
  street_address: string
  @IsString()
  address_type?: AddressType
}