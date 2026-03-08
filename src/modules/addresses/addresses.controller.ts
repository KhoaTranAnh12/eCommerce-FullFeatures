import { Body, Controller, Get, Param, Post, Put, Delete, Patch } from '@nestjs/common';
import { AddressesService } from './addresses.service';
import { CreateAddressDTO } from './DTOs/createAddressDTO';
import { UpdateAddressDTO } from './DTOs/updateAddressDTO';

@Controller('addresses')
export class AddressesController {

    constructor(private readonly addressService: AddressesService) { }

    @Get()
    getAllAddresses() {
        return this.addressService.findAll()
    }

    @Get(':id')
    getOneAddress(@Param('id') id: number) {
        return this.addressService.findOne(id)
    }

    @Get('user/:userId')
    getAddressFromUser(@Param('userId') userID: number) {
        return this.addressService.findByUserID(userID)
    }

    @Post()
    createAddress(@Body() DTO: CreateAddressDTO) {
        return this.addressService.create(DTO)
    }

    @Put(':id')
    updateAddress(@Param('id') id: number, @Body() DTO: UpdateAddressDTO) {
        return this.addressService.update(id, DTO)
    }

    @Delete(':id')
    deleteAddress(@Param('id') id: number) {
        return this.addressService.delete(id)
    }

    @Patch(':id')
    setDefault(@Param('id') id: number) {
        return this.addressService.setDefault(id)
    }
}
