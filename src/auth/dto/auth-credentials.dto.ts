import { IsString, Length, Matches } from 'class-validator';

export class AuthCredentialsDto {
  @IsString()
  @Length(4, 20, { message: 'Username must be between 4 and 20 characters' })
  username: string;

  @IsString()
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\S]{8,20}$/,
    {
      message:
        'Password must be at least 8 characters long, include uppercase, lowercase, number, and special character',
    },
  )
  password: string;
}
