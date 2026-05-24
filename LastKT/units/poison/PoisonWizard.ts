import { Wizard } from "../../core/Wizard";

export class PoisonWizard extends Wizard {
    private poisonDamage: number = 8;
    constructor() { super("Ядовитый маг", 10); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с дополнительным уроном от яда ${this.poisonDamage}`;
    }
}