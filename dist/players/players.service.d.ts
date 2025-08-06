import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { PrismaService } from 'src/prisma/prisma.service';
export declare class PlayersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(info: CreatePlayerDto): Promise<{
        id: number;
        namePlayer: string;
        lastname: string;
        nationality: string;
        age: number;
        position: string;
        equipoId: number;
    }>;
    findAll(): Promise<string>;
    findOne(id: number): Promise<{
        id: number;
        namePlayer: string;
        lastname: string;
        nationality: string;
        age: number;
        position: string;
        equipoId: number;
    }>;
    update(id: number, updatePlayerDto: UpdatePlayerDto): string;
    remove(id: number): string;
}
