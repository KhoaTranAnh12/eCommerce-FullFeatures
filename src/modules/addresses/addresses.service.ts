import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Address } from './addresses.entity'
import { CreateAddressDTO } from './DTOs/createAddressDTO'
import { UpdateAddressDTO } from './DTOs/updateAddressDTO'

@Injectable()
export class AddressesService {

  constructor(
    @InjectRepository(Address)
    private readonly addressRepo: Repository<Address>
  ) { }

  async findAll() {
    return await this.addressRepo.find()
  }

  async findOne(id: number) {
    const address = await this.addressRepo.findOne({
      where: { address_id: id }
    })

    if (!address) {
      throw new NotFoundException('Address not found')
    }

    return address
  }

  async findByUserID(userID: number) {
    return await this.addressRepo.find({
      where: { user_id: userID }
    })
  }

  async create(dto: CreateAddressDTO) {

    const userAddresses = await this.addressRepo.find()

    if (userAddresses.length >= 3) throw new BadRequestException("Can't add more addresses")

    const address = this.addressRepo.create(dto)
    
    return await this.addressRepo.save(address)
  }

  async update(id: number, dto: UpdateAddressDTO) {

    const address = await this.findOne(id)

    Object.assign(address, dto)

    return await this.addressRepo.save(address)
  }

  async delete(id: number) {

    const address = await this.findOne(id)

    return await this.addressRepo.remove(address)
  }

  async setDefault(id: number) {

    const address = await this.findOne(id)

    // reset default address của user
    await this.addressRepo.update(
      { user_id: address.user_id },
      { is_default: false }
    )

    // set address này thành default
    address.is_default = true

    return await this.addressRepo.save(address)
  }
}