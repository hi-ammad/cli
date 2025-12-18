import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import {
  moduleTpl,
  controllerTpl,
  serviceTpl,
  providerTpl,
  middlewareTpl,
  pipeTpl,
  guardTpl,
  interceptorTpl,
  filterTpl,
  specTpl,
  resourceModuleTpl,
  resourceControllerTpl,
  resourceServiceTpl,
  createDtoTpl,
  updateDtoTpl,
  entityTpl
} from '@/templates';

export const CorePlugin = {
  name: 'core',
  register(reg: any) {
    const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);

    const genFile = async (dir: string, file: string, content: string, dryRun?: boolean) => {
      if (dryRun) return;
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, file), content);
    };

    // Module
    reg.registerGenerator('module', async ({ name, options, wireAppModule, cwd }: any) => {
      const dir = options.flat ? join(cwd, 'src') : join(cwd, 'src', name);
      await genFile(dir, `${name}.module.ts`, moduleTpl(name), options.dryRun);
      await wireAppModule(`${cap(name)}Module`, options.flat ? `./${name}.module` : `./${name}/${name}.module`, 'imports');
    });

    // Controller
    reg.registerGenerator('controller', async ({ name, options, wireAppModule, cwd }: any) => {
      const dir = options.flat ? join(cwd, 'src') : join(cwd, 'src', name);
      await genFile(dir, `${name}.controller.ts`, controllerTpl(name), options.dryRun);
      if (options.spec) await genFile(dir, `${name}.controller.spec.ts`, specTpl(name), options.dryRun);
    });

    // Service
    reg.registerGenerator('service', async ({ name, options, wireAppModule, cwd }: any) => {
      const dir = options.flat ? join(cwd, 'src') : join(cwd, 'src', name);
      await genFile(dir, `${name}.service.ts`, serviceTpl(name), options.dryRun);
      if (options.spec) await genFile(dir, `${name}.service.spec.ts`, specTpl(name), options.dryRun);
    });

    // Guard
    reg.registerGenerator('guard', async ({ name, options, cwd }: any) => {
      const dir = options.flat ? join(cwd, 'src') : join(cwd, 'src', name);
      await genFile(dir, `${name}.guard.ts`, guardTpl(name), options.dryRun);
    });

    // Resource (Full CRUD)
    reg.registerGenerator('resource', async ({ name, options, wireAppModule, cwd }: any) => {
      const base = options.flat ? join(cwd, 'src') : join(cwd, 'src', name);
      if (options.dryRun) return;

      await mkdir(join(base, 'dto'), { recursive: true });
      await mkdir(join(base, 'entities'), { recursive: true });

      await genFile(base, `${name}.module.ts`, resourceModuleTpl(name), options.dryRun);
      await genFile(base, `${name}.controller.ts`, resourceControllerTpl(name), options.dryRun);
      await genFile(base, `${name}.service.ts`, resourceServiceTpl(name), options.dryRun);

      await genFile(join(base, 'dto'), `create-${name}.dto.ts`, createDtoTpl(name), options.dryRun);
      await genFile(join(base, 'dto'), `update-${name}.dto.ts`, updateDtoTpl(name), options.dryRun);
      await genFile(join(base, 'entities'), `${name}.entity.ts`, entityTpl(name), options.dryRun);

      const targetModule = options.module
        ? join(cwd, 'src', `${options.module}.module.ts`)
        : join(cwd, 'src', 'app.module.ts');

      // If target doesn't exist, create a basic app.module.ts
      try {
        await import(targetModule);
      } catch {
        await mkdir(join(cwd, 'src'), { recursive: true });
        await writeFile(targetModule, `
          import { Module } from '@nestjs/common';

          @Module({
            imports: [],
            controllers: [],
            providers: [],
          })
          export class AppModule {}
  `);
      }

      await wireAppModule(`${cap(name)}Module`, options.flat ? `./${name}.module` : `./${name}/${name}.module`, 'imports', targetModule);

      if (options.spec) {
        await genFile(base, `${name}.controller.spec.ts`, specTpl(name), options.dryRun);
        await genFile(base, `${name}.service.spec.ts`, specTpl(name), options.dryRun);
      }
    });
  },
};


