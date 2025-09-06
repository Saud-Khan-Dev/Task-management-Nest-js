import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthCredentialsDto } from './dto/auth-credentials.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/sign-up')
  signUp(@Body() body: AuthCredentialsDto) {
    return this.authService.createUser(body);
  }

  @Post('/sign-in')
  signIn(@Body() body: AuthCredentialsDto) {
    return this.authService.signIn(body);
  }
}
