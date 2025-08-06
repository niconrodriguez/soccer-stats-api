import { IsString, IsNotEmpty, IsInt } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateStatisticDto {
  @IsInt()
  goals: number;
  @IsInt()
  assists: number;
  @IsInt()
  games_played: number;
  @IsInt()
  season: number;

  playerId: number;
}
