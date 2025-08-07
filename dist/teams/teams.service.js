"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const players_service_1 = require("../players/players.service");
let TeamsService = class TeamsService {
    prisma;
    players;
    constructor(prisma, players) {
        this.prisma = prisma;
        this.players = players;
    }
    async create(info) {
        try {
            return await this.prisma.team.create({ data: info });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientValidationError) {
                throw new common_1.InternalServerErrorException('Datos inválidos para crear el equipo.');
            }
            throw new common_1.InternalServerErrorException('Error al crear equipo.');
        }
    }
    async addPlayerById({ playerId, teamId }) {
        await this.findOne(teamId);
        await this.players.findOne(playerId);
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
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error al encontrar todos los equipos');
        }
    }
    async findOne(id) {
        try {
            return await this.prisma.team.findUniqueOrThrow({ where: { id } });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException(`Equipo con ID "${id}" no encontrado`);
            }
            throw new common_1.InternalServerErrorException('Error al encontrar el equipo por Id');
        }
    }
    async update(id, info) {
        try {
            return await this.prisma.team.update({
                data: info,
                where: { id },
            });
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error al actualizar equipo.');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.team.delete({ where: { id } });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException(`Equipo con ID "${id}" no encontrado`);
            }
            throw new common_1.InternalServerErrorException('Error al eliminar el equipo por Id');
        }
    }
};
exports.TeamsService = TeamsService;
exports.TeamsService = TeamsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        players_service_1.PlayersService])
], TeamsService);
//# sourceMappingURL=teams.service.js.map