import { IsOptional, IsString } from 'class-validator'

import { AddressType } from "../addresses.entity"

export class UpdateAddressDTO {
  @IsOptional()
  @IsString()
  recipient_name: string
  @IsOptional()
  @IsString()
  recipient_phone: string
  @IsOptional()
  @IsString()
  province: string
  @IsOptional()
  @IsString()
  district: string
  @IsOptional()
  @IsString()
  ward: string
  @IsOptional()
  @IsString()
  street_address: string
  @IsOptional()
  @IsString()
  address_type: AddressType
}