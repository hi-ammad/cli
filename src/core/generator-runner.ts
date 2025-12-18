import { registry } from './registry';
import { parseFlags } from './flags';

export async function runGenerator(type: string, name: string, flags: string[]) {
  console.log(`Running generator: ${type} ${name} ${flags.join(' ')}`);
  const gen = registry.generators.get(type);
  if (!gen) throw new Error(`Unknown generator ${type}`);

  await gen({
    name,
    cwd: process.cwd(),
    options: parseFlags(flags),
    wireAppModule: (await import('../schematics/app-module')).wireAppModule,
  });
}
