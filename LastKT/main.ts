import { FireFactory } from "./factories/FireFactory";
import { FrostFactory } from "./factories/FrostFactory";
import { PoisonFactory } from "./factories/PoisonFactory";
import { UnitFactory } from "./core/UnitFactory";
import { Unit } from "./core/Unit";

function main() {
    const factories: UnitFactory[] = [
        new FireFactory(),
        new FrostFactory(),
        new PoisonFactory()
    ];

    console.log("10 случайных юнитов:");

    for (let i = 0; i < 10; i++) {
        const factory = factories[Math.floor(Math.random() * factories.length)];
        
        const typeRoll = Math.floor(Math.random() * 3);
        let unit: Unit;

        if (typeRoll === 0) unit = factory.createWarrior();
        else if (typeRoll === 1) unit = factory.createWizard();
        else unit = factory.createArcher();

        console.log(`${i + 1}. ${unit.getDescription()}`);
    }
}

main();