import { ConflictException, Injectable, NotFoundException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Category } from './categories.entity'
import { CreateCategoryDTO } from './DTOs/createCategoriesDTO'
import { UpdateCategoryDTO } from './DTOs/updateCategoriesDTO'

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private categoriesRepo: Repository<Category>
  ) { }

  async create(dto: CreateCategoryDTO) {
    const category = this.categoriesRepo.create(dto)
    try {
      return await this.categoriesRepo.save(category)
    }
    catch (error) {

      if (error.code === '23505') {
        throw new ConflictException('Category name or slug already exists')
      }

      throw error
    }
  }

  async findAll() {
    return await this.categoriesRepo.find({
      relations: ['children']
    })
  }

  async findOne(id: number) {
    const category = await this.categoriesRepo.findOne({
      where: { category_id: id },
      relations: ['children']
    })

    if (!category) {
      throw new NotFoundException('Category not found')
    }

    return category
  }

  async findChildren(id: number) {
    const category = await this.categoriesRepo.findOne({
      where: { parent_id: id },
      relations: ['children']
    })

    if (!category) {
      throw new NotFoundException('Category not found')
    }

    return category
  }


  async update(id: number, dto: UpdateCategoryDTO) {
    const category = await this.findOne(id)

    Object.assign(category, dto)

    return await this.categoriesRepo.save(category)
  }

  async remove(id: number) {
    const category = await this.findOne(id)
    return await this.categoriesRepo.remove(category)
  }
}