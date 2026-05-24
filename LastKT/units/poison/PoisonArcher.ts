import { Archer } from "../../core/Archer";

export class PoisonArcher extends Archer {
    private poisonDamage: number = 6;
    constructor() { super("Ядовитый лучник", 12); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с дополнительным уроном от яда ${this.poisonDamage}`;
    }
}