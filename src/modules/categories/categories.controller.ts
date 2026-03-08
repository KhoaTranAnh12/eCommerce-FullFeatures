import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body
} from '@nestjs/common'
import { CategoriesService } from './categories.service'
import { CreateCategoryDTO } from './DTOs/createCategoriesDTO'
import { UpdateCategoryDTO } from './DTOs/updateCategoriesDTO'

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) { }

  @Post()
  create(@Body() dto: CreateCategoryDTO) {
    return this.categoriesService.create(dto)
  }

  @Get()
  findAll() {
    return this.categoriesService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.categoriesService.findOne(id)
  }

  @Get('/children:id')
  findChildren(@Param('id') id: number){
    return this.categoriesService.findChildren(id)
  }

  @Patch(':id')
  update(
    @Param('id') id: number,
    @Body() dto: UpdateCategoryDTO
  ) {
    return this.categoriesService.update(id, dto)
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.categoriesService.remove(id)
  }
}