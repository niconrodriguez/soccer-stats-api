import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
export declare class TeamsController {
    private readonly teamsService;
    constructor(teamsService: TeamsService);
    vinculatePlayer(teamId: number, playerId: number): Promise<{
        id: number;
        namePlayer: string;
        lastname: string;
        nationality: string;
        age: number;
        position: string;
        equipoId: number;
    }>;
    create(createTeamDto: CreateTeamDto): Promise<{
        id: number;
        name: string;
        city: string | null;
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
    findOne(id: string): Promise<{
        id: number;
        name: string;
        city: string | null;
    }>;
    update(id: string, updateTeamDto: UpdateTeamDto): Promise<{
        id: number;
        name: string;
        city: string | null;
    }>;
    remove(id: string): Promise<{
        id: number;
        name: string;
        city: string | null;
    }>;
}
