import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common'
import { UsersService } from './users.service'
import { CreateUserDTO } from './DTOs/createUserDTO'
import { UpdateUserDTO } from './DTOs/updateUserDTO'
import { UpdateEmailDTO } from './DTOs/updateEmailDTO'
import { UpdatePasswordDTO } from './DTOs/updatePasswordDTO'
@Controller('users')
export class UsersController {

  constructor(private readonly usersService: UsersService) {}

  @Get()
  getAllUsers() {
    return this.usersService.findAll()
  }

  @Get(':id')
  getUser(@Param('id') id: string) {
    return this.usersService.findOne(Number(id))
  }

  @Post()
  createUser(@Body() DTO: CreateUserDTO) {
    return this.usersService.create(DTO)
  }

  @Patch(':id')
  updateUser(
    @Param('id') id: string,
    @Body() DTO: UpdateUserDTO
  ) {
    return this.usersService.update(Number(id), DTO)
  }

  @Patch('email/:id')
  changeEmail(
    @Param('id') id: string,
    @Body() DTO: UpdateEmailDTO
  ) {
    return this.usersService.updateEmail(Number(id), DTO)
  }

  @Patch('password/:id')
  changePassword(
    @Param('id') id: string,
    @Body() DTO: UpdatePasswordDTO
  ) {
    return this.usersService.updatePassword(Number(id), DTO)
  }


  @Delete(':id')
  deleteUser(@Param('id') id: string) {
    return this.usersService.remove(Number(id))
  }

}