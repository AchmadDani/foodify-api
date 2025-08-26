import { IsEmail, IsNotEmpty, MinLength } from "class-validator";

export class SignUpDto {
    @IsNotEmpty() username: string;
    @IsNotEmpty() fullname: string;
    @IsEmail() email: string;
    @MinLength(6) password: string;
    @MinLength(6) retypepassword: string;
}