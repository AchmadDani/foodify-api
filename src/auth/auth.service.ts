import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { User, UserRole } from 'src/users/user.entity';
import { Repository } from 'typeorm';
import { SignUpDto } from './dto/sign-up.dto';
import * as bcrypt from 'bcrypt';
import { SignInDto } from './dto/sign-in.dto';

@Injectable()
export class AuthService {
    constructor(
        @InjectRepository(User) private readonly userRepo: Repository<User>,
        private readonly jwt: JwtService,
    ) {}

    async signUp(dto: SignUpDto) {
        if (dto.password !== dto.retypepassword) {
            throw new BadRequestException('password mismatch');
        }
        const exists = await this.userRepo.findOne({
            where: [{ username: dto.username}, { email: dto.email }],
        });
        if (exists) throw new BadRequestException('Username or email already taken');

        const password_hash = await bcrypt.hash(dto.password, 10);
        const user = this.userRepo.create({
            username: dto.username,
            fullname: dto.fullname,
            email: dto.email,
            password_hash,
            role: UserRole.USER
        });
        await this.userRepo.save(user);
        return { message: `User ${user.username} registered successfully`};
    }

    async signIn(dto: SignInDto) {
        const user = await this.userRepo.findOne({
            where: [{ username: dto.usernameOrEmail }, { email: dto.usernameOrEmail}],
        });
        if (!user) throw new UnauthorizedException('Invalid credentials');

        const valid = await bcrypt.compare(dto.password, user.password_hash);
        if (!valid) throw new UnauthorizedException('Invalid credentials');

        const payload = { sub: user.id, username: user.username, role: user.role};
        const accessToken = await this.jwt.signAsync(payload);

        return{
            accessToken,
            user: { id: user.id, username: user.username, fullname: user.fullname, role: user.role}
        };
    }

    // eslint-disable-next-line @typescript-eslint/require-await
    async profile(payload: { sub: string; username: string; role: string}) {
        return payload;
    }

}
