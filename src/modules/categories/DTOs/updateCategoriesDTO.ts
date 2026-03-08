import { IsOptional, IsString, IsInt, IsBoolean } from 'class-validator'

export class UpdateCategoryDTO {

  @IsOptional()
  @IsInt()
  parent_id?: number

  @IsOptional()
  @IsString()
  category_name?: string

  @IsOptional()
  @IsString()
  slug?: string

  @IsOptional()
  @IsString()
  description?: string

  @IsOptional()
  @IsString()
  category_image?: string

  @IsOptional()
  @IsBoolean()
  is_active?: boolean

  @IsOptional()
  @IsInt()
  display_order?: number
}