export const middlewareTpl = (n: string) => `
import { Injectable, NestMiddleware } from '@nestjs/common';

@Injectable()
export class ${cap(n)}Middleware implements NestMiddleware {
  use(req: any, res: any, next: () => void) {
    next();
  }
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
