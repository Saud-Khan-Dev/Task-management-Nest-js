import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UserEntity } from './user.entity';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrastegy } from './jwt-strategy.strategy';

@Module({
  imports: [
    PassportModule.register({
      defaultStrategy: 'jwt',
    }),

    JwtModule.register({
      secret: 'Saudkhan',
      signOptions: {
        expiresIn: 3600,
      },
    }),

    TypeOrmModule.forFeature([UserEntity]),
  ],
  providers: [AuthService, JwtStrastegy],
  controllers: [AuthController],
  exports: [JwtStrastegy, PassportModule],
})
export class AuthModule {}
