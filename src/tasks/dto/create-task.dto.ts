import { IsNotEmpty, IsString } from 'class-validator';

export class CreateTAskDto {
  @IsNotEmpty()
  @IsString()
  title: string;
  @IsNotEmpty()
  @IsString()
  description: string;
}
