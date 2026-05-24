import { UnitFactory } from "../core/UnitFactory";
import { FrostWarrior } from "../units/frost/FrostWarrior";
import { FrostWizard } from "../units/frost/FrostWizard";
import { FrostArcher } from "../units/frost/FrostArcher";

export class FrostFactory extends UnitFactory {
    public createWarrior() { return new FrostWarrior(); }
    public createWizard() { return new FrostWizard(); }
    public createArcher() { return new FrostArcher(); }
}