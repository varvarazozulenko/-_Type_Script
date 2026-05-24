import { Warrior } from "../../core/Warrior";

export class FireWarrior extends Warrior {
    private fireDamage: number = 10;
    constructor() { super("Огненный воин", 15); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}