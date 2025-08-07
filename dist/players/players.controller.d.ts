import { PlayersService } from './players.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
export declare class PlayersController {
    private readonly playersService;
    constructor(playersService: PlayersService);
    create(createPlayerDto: CreatePlayerDto): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    findAll(): Promise<string>;
    findOne(id: string): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    update(id: string, updatePlayerDto: UpdatePlayerDto): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
    remove(id: string): Promise<{
        namePlayer: string;
        lastname: string;
        position: string;
        nationality: string;
        age: number;
        equipoId: number;
        id: number;
    }>;
}
