import { Module } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { StatisticsController } from './statistics.controller';
import { PlayersModule } from 'src/players/players.module';
@Module({
  imports: [PlayersModule], 
  controllers: [StatisticsController],
  providers: [StatisticsService],
})
export class StatisticsModule {}
