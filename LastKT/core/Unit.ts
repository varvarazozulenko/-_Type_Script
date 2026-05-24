export abstract class Unit {
    constructor(public description: string, public baseDamage: number) {}
    public abstract getDescription(): string;
}