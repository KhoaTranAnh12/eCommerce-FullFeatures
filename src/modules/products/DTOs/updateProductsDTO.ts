import {
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsInt
} from 'class-validator'

export class UpdateProductDTO {

  @IsOptional()
  @IsInt()
  category_id?: number

  @IsOptional()
  @IsString()
  product_name?: string

  @IsOptional()
  @IsString()
  slug?: string

  @IsOptional()
  @IsString()
  short_description?: string

  @IsOptional()
  @IsString()
  full_description?: string

  @IsOptional()
  @IsNumber()
  base_price?: number

  @IsOptional()
  @IsNumber()
  sale_price?: number

  @IsOptional()
  @IsNumber()
  cost_price?: number

  @IsOptional()
  @IsString()
  brand?: string

  @IsOptional()
  @IsString()
  sku?: string

  @IsOptional()
  @IsString()
  barcode?: string

  @IsOptional()
  @IsInt()
  stock_quantity?: number

  @IsOptional()
  @IsInt()
  low_stock_threshold?: number

  @IsOptional()
  @IsNumber()
  weight?: number

  @IsOptional()
  @IsString()
  dimensions?: string

  @IsOptional()
  @IsInt()
  warranty_months?: number

  @IsOptional()
  @IsBoolean()
  is_featured?: boolean

  @IsOptional()
  @IsBoolean()
  is_active?: boolean
}