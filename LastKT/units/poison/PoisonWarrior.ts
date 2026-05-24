import { Warrior } from "../../core/Warrior";

export class PoisonWarrior extends Warrior {
    private poisonDamage: number = 5;
    constructor() { super("Ядовитый воин", 15); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с дополнительным уроном от яда ${this.poisonDamage}`;
    }
}