import { PlayersService } from './players.service';
import { CreatePlayerDto } from './dto/create-player.dto';
import { UpdatePlayerDto } from './dto/update-player.dto';
export declare class PlayersController {
    private readonly playersService;
    constructor(playersService: PlayersService);
    create(createPlayerDto: CreatePlayerDto): Promise<{
        id: number;
        namePlayer: string;
        lastname: string;
        nationality: string;
        age: number;
        position: string;
        equipoId: number;
    }>;
    findAll(): Promise<string>;
    findOne(id: string): Promise<{
        id: number;
        namePlayer: string;
        lastname: string;
        nationality: string;
        age: number;
        position: string;
        equipoId: number;
    }>;
    update(id: string, updatePlayerDto: UpdatePlayerDto): string;
    remove(id: string): string;
}
