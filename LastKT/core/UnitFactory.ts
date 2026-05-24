import { Warrior } from "./Warrior";
import { Wizard } from "./Wizard";
import { Archer } from "./Archer";

export abstract class UnitFactory {
    public abstract createWarrior(): Warrior;
    public abstract createWizard(): Wizard;
    public abstract createArcher(): Archer;
}