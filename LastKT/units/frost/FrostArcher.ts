import { Archer } from "../../core/Archer";

export class FrostArcher extends Archer {
    private slowdown: number = 30;
    constructor() { super("Морозный лучник", 12); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с процентом замедления ${this.slowdown}%`;
    }
}