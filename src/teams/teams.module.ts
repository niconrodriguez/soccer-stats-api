import { Module } from '@nestjs/common';
import { TeamsService } from './teams.service';
import { TeamsController } from './teams.controller';
import { PlayersModule } from 'src/players/players.module';

@Module({
  imports: [PlayersModule], // Por ahora solo importo el modulo de jugador.
  controllers: [TeamsController],
  providers: [TeamsService],
})
export class TeamsModule {}
