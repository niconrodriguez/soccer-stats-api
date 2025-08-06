import { Module } from '@nestjs/common';
import { PlayersService } from './players.service';
import { PlayersController } from './players.controller';

@Module({
  imports: [], // Importamos los modulos de teams y statistics
  exports: [PlayersService],
  controllers: [PlayersController],
  providers: [PlayersService],
})
export class PlayersModule {}
