import { Warrior } from "../../core/Warrior";

export class FrostWarrior extends Warrior {
    private slowdown: number = 20;
    constructor() { super("Морозный воин", 15); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с процентом замедления ${this.slowdown}%`;
    }
}