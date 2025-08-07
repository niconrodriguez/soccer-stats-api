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
exports.PlayersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let PlayersService = class PlayersService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(info) {
        try {
            return await this.prisma.player.create({ data: info });
        }
        catch (error) {
            console.error(error);
            throw new common_1.InternalServerErrorException('Error al crear jugador.');
        }
    }
    async findAll() {
        try {
            return await `This action returns all players`;
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error al encontrar todos los jugadores');
        }
    }
    async findOne(id) {
        try {
            return await this.prisma.player.findUniqueOrThrow({ where: { id } });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException(`Jugador con ID "${id}" no encontrado`);
            }
            throw new common_1.InternalServerErrorException('Error al encontrar al jugador');
        }
    }
    async update(id, info) {
        try {
            return await this.prisma.player.update({
                data: info,
                where: { id },
            });
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Error al actualizar jugador.');
        }
    }
    async remove(id) {
        try {
            return await this.prisma.player.delete({ where: { id } });
        }
        catch (error) {
            if (error instanceof client_1.Prisma.PrismaClientKnownRequestError &&
                error.code === 'P2025') {
                throw new common_1.NotFoundException(`Jugador con ID "${id}" no encontrado`);
            }
            throw new common_1.InternalServerErrorException('Error al eliminar el jugador por Id');
        }
    }
};
exports.PlayersService = PlayersService;
exports.PlayersService = PlayersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PlayersService);
//# sourceMappingURL=players.service.js.map