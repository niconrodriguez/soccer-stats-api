import { IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class CreateTeamDto {
  @IsString({ message: 'Deberia ser una cadena de texto' })
  @Matches(/[a-zA-Z]/, {
    message: 'El "name" debe contener almenos una letra',
  })
  @IsNotEmpty({ message: 'El "name" no puede quedar vacio' })
  name: string;

  @IsString({ message: '"city" deberia ser una cadena de texto' })
  @Matches(/[a-zA-Z]/, {
    message: 'La "city" debe contener almenos una letras',
  })
  @IsOptional()
  city?: string;
}

// Validar con regex para que valide que minimo haya 3 letras en el texto/string
