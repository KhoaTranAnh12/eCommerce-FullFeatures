import {
  IsString,
  IsOptional,
  IsNumber,
  IsBoolean,
  IsInt
} from 'class-validator'

export class CreateProductDTO {

  @IsInt()
  category_id: number

  @IsString()
  product_name: string

  @IsString()
  slug: string

  @IsOptional()
  @IsString()
  short_description?: string

  @IsOptional()
  @IsString()
  full_description?: string

  @IsNumber()
  base_price: number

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