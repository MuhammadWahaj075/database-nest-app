import { Controller, Get, Post, Put, Delete, Body, Param, HttpCode, HttpStatus, NotFoundException } from '@nestjs/common';
import { UserService } from './user.service';
import { User } from './entity/user.entity';
import { CreateUserDto } from './dto/create-user-dto';

@Controller('users')
export class UserController {
    constructor(private readonly userService: UserService) { }

    @Get()
    async findAll(): Promise<User[]> {
        return await this.userService.findAll();
    }

    @Get(':id')
    async findById(@Param('id') id: string): Promise<User> {
        return await this.userService.findById(id);
    }

    @Post()
    async create(@Body() createUserDto: CreateUserDto): Promise<User> {
        return await this.userService.create(createUserDto);
    }

    @Put(':id')
    @HttpCode(HttpStatus.OK)
    async update(
        @Param('id') id: string,
        @Body() updateUserDto: CreateUserDto
    ): Promise<User> {
        try {
            return await this.userService.update(id, updateUserDto);
        } catch (error) {
            if (error instanceof NotFoundException) {
                throw new NotFoundException({
                    status: HttpStatus.NOT_FOUND,
                    error: 'Update Operation Failed',
                    message: error.message
                });
            }
            throw error;
        }
    }

    @Delete(':id')
    @HttpCode(HttpStatus.OK)
    async delete(@Param('id') id: string): Promise<{ message: string }> {
        try {
            return await this.userService.delete(id);
        } catch (error) {
            if (error instanceof NotFoundException) {
                throw new NotFoundException({
                    status: HttpStatus.NOT_FOUND,
                    error: 'Delete Operation Failed',
                    message: error.message
                });
            }
            throw error;
        }
    }
}