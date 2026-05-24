import { Archer } from "../../core/Archer";

export class FireArcher extends Archer {
    private fireDamage: number = 8;
    constructor() { super("Огненный лучник", 12); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}