export const resourceModuleTpl = (n: string) => `
import { Module } from '@nestjs/common';
import { ${cap(n)}Service } from './${n}.service';
import { ${cap(n)}Controller } from './${n}.controller';

@Module({
  controllers: [${cap(n)}Controller],
  providers: [${cap(n)}Service],
})
export class ${cap(n)}Module {}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
