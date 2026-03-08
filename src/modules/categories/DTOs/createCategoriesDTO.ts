import { IsOptional, IsString, IsInt, IsBoolean } from 'class-validator'

export class CreateCategoryDTO {

  @IsOptional()
  @IsInt()
  parent_id?: number

  @IsString()
  category_name: string

  @IsString()
  slug: string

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