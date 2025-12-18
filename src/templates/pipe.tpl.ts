export const pipeTpl = (n: string) => `
import { Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ${cap(n)}Pipe implements PipeTransform {
  transform(value: any) {
    return value;
  }
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
