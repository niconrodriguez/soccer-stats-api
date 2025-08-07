import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsOptional,
  Matches,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreatePlayerDto {
  @IsString({ message: 'El name debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El name es obligatorio' })
  namePlayer: string;

  @IsString({ message: 'Debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'El apellido es obligatorio' })
  lastname: string;

  @IsString({ message: 'Debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'La posicion del jugador es obligatoria' })
  position: string;

  @IsString({ message: 'Debe ser una cadena de texto' })
  @IsNotEmpty({ message: 'Nacionalidad es obligatoria' })
  nationality: string;

  @Type(() => Number)
  @IsNotEmpty({ message: 'La edad es requerida' })
  @IsInt({ message: 'La edad debe ser un número entero' })
  age: number;

  @IsNotEmpty({ message: 'Debe incluirlo a un equipo existente' })
  equipoId: number;
}
