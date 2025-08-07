import { IsEmail, IsNotEmpty, IsString, Length } from "class-validator";


export class CreateUserDto {
    @IsNotEmpty({ message: 'First name cannot be empty' })
    @Length(3, 10, { message: 'First name must be between 3 and 10 characters' })
    @IsString()
    firstName: string;

    @IsNotEmpty({ message: 'Last name cannot be empty' })
    @Length(3, 10, { message: 'Last name must be between 3 and 10 characters' })
    @IsString()
    lastName: string;

    @IsEmail({}, { message: 'Please provide a valid email' })
    @IsNotEmpty({ message: 'Email cannot be empty' })
    @IsString()
    email: string;


}