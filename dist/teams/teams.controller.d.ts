import { TeamsService } from './teams.service';
import { CreateTeamDto } from './dto/create-team.dto';
import { UpdateTeamDto } from './dto/update-team.dto';
export declare class TeamsController {
    private readonly teamsService;
    constructor(teamsService: TeamsService);
    vinculatePlayer(teamId: number, playerId: number): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    create(createTeamDto: CreateTeamDto): Promise<{
        name: string;
        city: string | null;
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
    findOne(id: string): Promise<{
        name: string;
        city: string | null;
        id: number;
    }>;
    update(id: string, updateTeamDto: UpdateTeamDto): Promise<{
        name: string;
        city: string | null;
        id: number;
    }>;
    remove(id: string): Promise<{
        name: string;
        city: string | null;
        id: number;
    }>;
}
