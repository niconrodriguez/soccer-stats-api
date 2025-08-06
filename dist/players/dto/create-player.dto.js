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
exports.CreatePlayerDto = void 0;
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
class CreatePlayerDto {
    namePlayer;
    lastname;
    position;
    nationality;
    age;
    equipoId;
}
exports.CreatePlayerDto = CreatePlayerDto;
__decorate([
    (0, class_validator_1.IsString)({ message: 'El name debe ser una cadena de texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El name es obligatorio' }),
    __metadata("design:type", String)
], CreatePlayerDto.prototype, "namePlayer", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Debe ser una cadena de texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'El apellido es obligatorio' }),
    __metadata("design:type", String)
], CreatePlayerDto.prototype, "lastname", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Debe ser una cadena de texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'La posicion del jugador es obligatoria' }),
    __metadata("design:type", String)
], CreatePlayerDto.prototype, "position", void 0);
__decorate([
    (0, class_validator_1.IsString)({ message: 'Debe ser una cadena de texto' }),
    (0, class_validator_1.IsNotEmpty)({ message: 'Nacionalidad es obligatoria' }),
    __metadata("design:type", String)
], CreatePlayerDto.prototype, "nationality", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNotEmpty)({ message: 'La edad es requerida' }),
    (0, class_validator_1.IsInt)({ message: 'La edad debe ser un número entero' }),
    __metadata("design:type", Number)
], CreatePlayerDto.prototype, "age", void 0);
__decorate([
    (0, class_validator_1.IsNotEmpty)({ message: 'Debe incluirlo a un equipo existente' }),
    __metadata("design:type", Number)
], CreatePlayerDto.prototype, "equipoId", void 0);
//# sourceMappingURL=create-player.dto.js.map