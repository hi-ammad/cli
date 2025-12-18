export type GeneratorFn = (ctx: any) => Promise<void>;

class Registry {
  generators = new Map<string, GeneratorFn>();
  registerGenerator(name: string, fn: GeneratorFn) {
    this.generators.set(name, fn);
  }
}

export const registry = new Registry();
