import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class PlayersService {
  constructor(private prisma: PrismaService) {}

  async create(info: CreatePlayerDto) {
    try {
      return await this.prisma.player.create({ data: info });
    } catch (error) {
      console.error(error); // Muy útil para saber qué error lanza
      throw new InternalServerErrorException('Error al crear jugador.');
    }
  }

  async findAll() {
    try {
      return await `This action returns all players`;
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al encontrar todos los jugadores',
      );
    }
  }

  async findOne(id: number) {
    try {
      return await this.prisma.player.findUniqueOrThrow({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Jugador con ID "${id}" no encontrado`);
      }
      throw new InternalServerErrorException('Error al encontrar al jugador');
    }
  }

  update(id: number, updatePlayerDto: UpdatePlayerDto) {
    return `This action updates a #${id} player`;
  }

  remove(id: number) {
    return `This action removes a #${id} player`;
  }
}
