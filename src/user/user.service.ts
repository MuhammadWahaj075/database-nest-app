import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entity/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from './dto/create-user-dto';
import { isUUID } from 'class-validator';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>
    ) { }

    async findAll(): Promise<User[]> {
        return await this.userRepository.find();
    }

    async findById(id: string): Promise<User> {
        const user = await this.userRepository.findOneBy({ id });
        if (!user || !isUUID(id)) {
            throw new NotFoundException(`User not found with ID: ${id}`);
        }
        return user;
    }

     async create(createUserDto: CreateUserDto): Promise<User> {
        const existingUser = await this.userRepository.findOne({
            where: { email: createUserDto.email }
        });

        if (existingUser) {
            throw new ConflictException(`User with email ${createUserDto.email} already exists`);
        }

        const newUser = this.userRepository.create(createUserDto);
        return await this.userRepository.save(newUser);
    }

    async update(id: string, updateUserDto: CreateUserDto): Promise<User> {
        if (!isUUID(id)) {
            throw new NotFoundException('Invalid user ID format. Please provide a valid UUID.');
        }

        const existingUser = await this.userRepository.findOneBy({ id });
        if (!existingUser) {
            throw new NotFoundException(`Unable to update. User with ID: ${id} does not exist in our records.`);
        }

        if (updateUserDto.email && updateUserDto.email !== existingUser.email) {
            const emailExists = await this.userRepository.findOne({
                where: { email: updateUserDto.email }
            });

            if (emailExists) {
                throw new ConflictException(`User with email ${updateUserDto.email} already exists`);
            }
        }

        Object.assign(existingUser, updateUserDto);
        return await this.userRepository.save(existingUser);
    }

    async delete(id: string): Promise<{ message: string }> {
        if (!isUUID(id)) {
            throw new NotFoundException('Invalid user ID format. Please provide a valid ID.');
        }

        const user = await this.userRepository.findOneBy({ id });
        if (!user) {
            throw new NotFoundException(`Unable to delete. User with ID: ${id} does not exist in our records.`);
        }

        await this.userRepository.remove(user);
        return {
            message: `User has been successfully deleted`
        };
    }
}
