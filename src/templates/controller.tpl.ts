export const controllerTpl = (n: string) => `
import { Controller } from '@nestjs/common';

@Controller('${n}')
export class ${cap(n)}Controller {}
`;

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
