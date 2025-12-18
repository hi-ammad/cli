import { existsSync } from 'fs';
import { join } from 'path';
import { registry } from './registry';

export async function loadPlugins() {
  const file = join(process.cwd(), 'bun-cli.plugins.ts');
  if (!existsSync(file)) return;

  const { plugins } = await import(file);
  plugins.forEach((p: any) => p.register(registry));
}
