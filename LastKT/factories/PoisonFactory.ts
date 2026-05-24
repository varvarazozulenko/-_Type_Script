import { UnitFactory } from "../core/UnitFactory";
import { PoisonWarrior } from "../units/poison/PoisonWarrior";
import { PoisonWizard } from "../units/poison/PoisonWizard";
import { PoisonArcher } from "../units/poison/PoisonArcher";

export class PoisonFactory extends UnitFactory {
    public createWarrior() { return new PoisonWarrior(); }
    public createWizard() { return new PoisonWizard(); }
    public createArcher() { return new PoisonArcher(); }
}