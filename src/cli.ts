#!/usr/bin/env bun
import { loadPlugins } from '@/core/plugin-loader';
import { runGenerator } from '@/core/generator-runner';
import { chdir } from 'process';

const CWD = process.cwd();
chdir(CWD);

const [, , command, type, name, ...flags] = process.argv;

await loadPlugins();

if (command === 'generate' || command === 'g') {
  await runGenerator(type!, name!, flags);
} else {
  console.log('Commands: g|generate');
}
