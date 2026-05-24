import { UnitFactory } from "../core/UnitFactory";
import { FireWarrior } from "../units/fire/FireWarrior";
import { FireWizard } from "../units/fire/FireWizard";
import { FireArcher } from "../units/fire/FireArcher";

export class FireFactory extends UnitFactory {
    public createWarrior() { return new FireWarrior(); }
    public createWizard() { return new FireWizard(); }
    public createArcher() { return new FireArcher(); }
}