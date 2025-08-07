import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
import { PrismaService } from 'src/prisma/prisma.service';
export declare class PlayersService {
    private prisma;
    constructor(prisma: PrismaService);
    create(info: CreatePlayerDto): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    findAll(): Promise<string>;
    findOne(id: number): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    update(id: number, info: UpdatePlayerDto): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    remove(id: number): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
}
