export const serviceTpl = (n: string) => `
import { Injectable } from '@nestjs/common';

@Injectable()
export class ${cap(n)}Service {}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
