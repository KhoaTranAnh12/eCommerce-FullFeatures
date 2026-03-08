import { ConflictException, HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common'
import { CreateUserDTO } from './DTOs/createUserDTO'
import { UpdateUserDTO } from './DTOs/updateUserDTO'
import { User } from './users.entity'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import * as bcrypt from 'bcrypt'
import { UpdateEmailDTO } from './DTOs/updateEmailDTO'
import { UpdatePasswordDTO } from './DTOs/updatePasswordDTO'
import { UserResponseDTO } from './DTOs/userResponseDTO'

@Injectable()
export class UsersService {

  constructor(
    @InjectRepository(User)
    private usersRepo: Repository<User>
  ) {}

  async findAll() {
    let res = await this.usersRepo.find()
    if (res.length == 0){
      throw new NotFoundException('User Not Found')
    }
    else return res.map(user => new UserResponseDTO(user))
  }

  async findOne(id: number) {
    let res = await this.usersRepo.findOne({
      where: { user_id: id }
    })
    if (res == null){
      throw new NotFoundException('User Not Found')
    }
    else return new UserResponseDTO(res)
  }

  async create(DTO: CreateUserDTO) {
    const hashedPassword = await bcrypt.hash(DTO.password_hash, 10)
    const user = this.usersRepo.create({
      ...DTO,
      password_hash: hashedPassword
    })
    try{
      let res = await this.usersRepo.save(user)
      return new UserResponseDTO(res)
    }
    catch (error){
      if (error.code == '23505') throw new ConflictException('Email already exists')
      throw new InternalServerErrorException('Unknown Exception')
    }
  }

  async update(id: number, DTO: UpdateUserDTO) {
    
    let update = await this.usersRepo.update(id, DTO)

    if (update.affected === 0) {
      throw new NotFoundException('User Not Found')
    }

    return await this.findOne(id)
  }

  async updateEmail(id: number, DTO: UpdateEmailDTO){ // incomplete
    
    let res = await this.usersRepo.update(id, DTO)

    if (res.affected === 0) {
      throw new NotFoundException('User Not Found')
    }

    return await this.findOne(id)

  }

  async updatePassword(id: number, DTO: UpdatePasswordDTO){ // incomplete

    let res = await this.usersRepo.update(id, DTO)

    if (res.affected === 0) {
      throw new NotFoundException('User Not Found')
    }

    return await this.findOne(id)
    
  }

  async remove(id: number) { // incomplete

    let res = await this.usersRepo.delete(id)

    if (res.affected === 0) {
      throw new NotFoundException('User Not Found')
    }

    return 'OK'
  }

}