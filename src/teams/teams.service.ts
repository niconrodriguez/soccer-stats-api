import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';
import { PlayersService } from 'src/players/players.service';

interface AddPlayerParam {
  teamId: number;
  playerId: number;
}

@Injectable()
export class TeamsService {
  constructor(
    private prisma: PrismaService,
    private players: PlayersService,
  ) {}

  async create(info: CreateTeamDto) {
    try {
      return await this.prisma.team.create({ data: info });
    } catch (error) {
      if (error instanceof Prisma.PrismaClientValidationError) {
        throw new InternalServerErrorException(
          'Datos inválidos para crear el equipo.',
        );
      }
      throw new InternalServerErrorException('Error al crear equipo.');
    }
  }

  async addPlayerById({ playerId, teamId }: AddPlayerParam) {
    await this.findOne(teamId);
    await this.players.findOne(playerId);
    // si tengo tiempo, agregar validacion para evitar actualizar innecesariamente el Id del equipo del jugador

    return await this.prisma.player.update({
      where: { id: playerId },
      data: {
        team: {
          connect: {
            id: teamId,
          },
        },
      },
    });
  }

  async findAll() {
    try {
      return await this.prisma.team.findMany({ include: { players: true } });
    } catch (error) {
      throw new InternalServerErrorException(
        'Error al encontrar todos los equipos',
      );
    }
  }

  async findOne(id: number) {
    try {
      return await this.prisma.team.findUniqueOrThrow({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Equipo con ID "${id}" no encontrado`);
      }
      throw new InternalServerErrorException(
        'Error al encontrar el equipo por Id',
      );
    }
  }

  async update(id: number, info: UpdateTeamDto) {
    try {
      return await this.prisma.team.update({
        data: info,
        where: { id },
      });
    } catch (error) {
      throw new InternalServerErrorException('Error al actualizar equipo.');
    }
  }

  async remove(id: number) {
    try {
      return await this.prisma.team.delete({ where: { id } });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(`Equipo con ID "${id}" no encontrado`);
      }
      throw new InternalServerErrorException(
        'Error al eliminar el equipo por Id',
      );
    }
  }
}
