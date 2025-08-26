import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { SignUpDto } from './dto/sign-up.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private readonly auth: AuthService) {}

    @Post('signup')
    signUp(@Body() dto: SignUpDto) {
        return this.auth.signUp(dto);
    }

    @Post('signin')
    signIn(@Body() dto: SignInDto) {
        return this.auth.signIn(dto);
    }

    @UseGuards(JwtAuthGuard)
    @Get('profile')
    profile(@Req() req: any) {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
        return this.auth.profile(req.user);
    }





}
