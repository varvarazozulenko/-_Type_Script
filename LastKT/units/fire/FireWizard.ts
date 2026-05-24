import { Wizard } from "../../core/Wizard";

export class FireWizard extends Wizard {
    private fireDamage: number = 12;
    constructor() { super("Огненный маг", 10); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с дополнительным уроном от огня ${this.fireDamage}`;
    }
}