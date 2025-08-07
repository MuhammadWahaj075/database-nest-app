import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { IsEmail, IsNotEmpty, Length } from 'class-validator';

@Entity()
export class User {

    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({length: 10})
    @IsNotEmpty({message: 'First name cannot be empty'})
    @Length(3, 10, {message: 'First name must be between 3 and 10 characters'})
    firstName: string;

    @Column({length: 10})
    @IsNotEmpty({message: 'Last name cannot be empty'})
    @Length(3, 10, {message: 'Last name must be between 3 and 10 characters'})
    lastName: string;

    @Column({unique: true})
    @IsEmail({}, {message: 'Please provide a valid email'})
    @IsNotEmpty({message: 'Email cannot be empty'})
    email: string;
} 