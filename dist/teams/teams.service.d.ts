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
        name: string;
        city: string | null;
        id: number;
    }>;
    addPlayerById({ playerId, teamId }: AddPlayerParam): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    findAll(): Promise<({
        players: {
            namePlayer: string;
            lastname: string;
            position: string;
            nationality: string;
            age: number;
            equipoId: number;
            id: number;
        }[];
    } & {
        name: string;
        city: string | null;
        id: number;
    })[]>;
    findOne(id: number): Promise<{
        name: string;
        city: string | null;
        id: number;
    }>;
    update(id: number, info: UpdateTeamDto): Promise<{
        name: string;
        city: string | null;
        id: number;
    }>;
    remove(id: number): Promise<{
        name: string;
        city: string | null;
        id: number;
    }>;
}
export {};
