import { IsEmail, IsOptional, IsString, MinLength } from 'class-validator'

export class AuthDto {
    @IsOptional()
    @IsString()
    name: String

    @IsString({
        message: 'Email is required',
    })
    @IsEmail()
    email: string

    @MinLength(6, {
        message: 'Password must be at least 6 char',
    })
    @IsString({
        message: 'Password is required',
    })
    password: string
}
