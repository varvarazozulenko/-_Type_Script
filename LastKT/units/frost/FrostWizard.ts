import { Wizard } from "../../core/Wizard";

export class FrostWizard extends Wizard {
    private slowdown: number = 40;
    constructor() { super("Морозный маг", 10); }
    public getDescription(): string {
        return `${this.description}, базовый урон ${this.baseDamage} с процентом замедления ${this.slowdown}%`;
    }
}