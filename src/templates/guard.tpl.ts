export const guardTpl = (n: string) => `
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class ${cap(n)}Guard implements CanActivate {
  canActivate(ctx: ExecutionContext) { return true; }
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
