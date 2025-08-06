import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { PlayersService } from 'src/players/players.service';
interface AddPlayerParam {
    teamId: number;
    playerId: number;
}
export declare class TeamsService {
    private prisma;
    private players;
    constructor(prisma: PrismaService, players: PlayersService);
    create(info: CreateTeamDto): Promise<{
        id: number;
        name: string;
        city: string | null;
    }>;
    addPlayerById({ playerId, teamId }: AddPlayerParam): Promise<{
        id: number;
        namePlayer: string;
        lastname: string;
        nationality: string;
        age: number;
        position: string;
        equipoId: number;
    }>;
    findAll(): Promise<({
        players: {
            id: number;
            namePlayer: string;
            lastname: string;
            nationality: string;
            age: number;
            position: string;
            equipoId: number;
        }[];
    } & {
        id: number;
        name: string;
        city: string | null;
    })[]>;
    findOne(id: number): Promise<{
        id: number;
        name: string;
        city: string | null;
    }>;
    update(id: number, info: UpdateTeamDto): Promise<{
        id: number;
        name: string;
        city: string | null;
    }>;
    remove(id: number): Promise<{
        id: number;
        name: string;
        city: string | null;
    }>;
}
export {};
