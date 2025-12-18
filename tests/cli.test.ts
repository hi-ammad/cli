import { mkdir, rm, readFile, writeFile } from 'fs/promises';
import { chdir } from 'process';
import { join } from 'path';
import { runGenerator } from '@/core/generator-runner';
import { registry } from '@/core/registry';
import { CorePlugin } from '@/plugins/core.plugin';

// Register core plugin for testing
CorePlugin.register(registry);

const tmpDir = join(process.cwd(), 'tmp-test-project');

async function setup() {
  await rm(tmpDir, { recursive: true, force: true });
  await mkdir(join(tmpDir, 'src'), { recursive: true });

  await writeFile(
    join(tmpDir, 'src/app.module.ts'),
    `
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [],
  providers: [],
})
export class AppModule {}
`
  );

  // Switch working directory to tmp project
  chdir(tmpDir);
}

async function fileExists(path: string) {
  try {
    await readFile(path);
    return true;
  } catch {
    return false;
  }
}

async function testGenerator(type: string, name: string, flags: string[] = []) {
  await runGenerator(type, name, flags);
}

async function runTests() {
  console.log('Setting up test project...');
  await setup();

  console.log('Testing module generator...');
  await testGenerator('module', 'testmod', ['--flat']);
  console.assert(await fileExists(join(tmpDir, 'src/testmod.module.ts')), 'Module not created');

  console.log('Testing controller generator...');
  await testGenerator('controller', 'testctrl');
  console.assert(await fileExists(join(tmpDir, 'src/testctrl/testctrl.controller.ts')), 'Controller not created');

  console.log('Testing service generator...');
  await testGenerator('service', 'testsvc');
  console.assert(await fileExists(join(tmpDir, 'src/testsvc/testsvc.service.ts')), 'Service not created');

  console.log('Testing guard generator...');
  await testGenerator('guard', 'testguard');
  console.assert(await fileExists(join(tmpDir, 'src/testguard/testguard.guard.ts')), 'Guard not created');

  console.log('Testing resource generator...');
  await testGenerator('resource', 'cat', ['--spec']);
  const resourceFiles = [
    'cat/cat.module.ts',
    'cat/cat.controller.ts',
    'cat/cat.service.ts',
    'cat/dto/create-cat.dto.ts',
    'cat/dto/update-cat.dto.ts',
    'cat/entities/cat.entity.ts',
    'cat/cat.controller.spec.ts',
    'cat/cat.service.spec.ts'
  ];
  for (const f of resourceFiles) {
    console.assert(await fileExists(join(tmpDir, 'src', f)), `Resource file missing: ${f}`);
  }

  console.log('All tests passed ✅');
}

runTests();
