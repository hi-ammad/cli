
export const updateDtoTpl = (n: string) => `
import { PartialType } from '@nestjs/mapped-types';
import { Create${cap(n)}Dto } from './create-${n}.dto';

export class Update${cap(n)}Dto extends PartialType(Create${cap(n)}Dto) {}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
