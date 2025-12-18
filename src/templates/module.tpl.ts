export const moduleTpl = (n: string) => `
import { Module } from '@nestjs/common';

@Module({})
export class ${cap(n)}Module {}
`;

const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);
