export const filterTpl = (n: string) => `
import { Catch, ExceptionFilter, ArgumentsHost } from '@nestjs/common';

@Catch()
export class ${cap(n)}Filter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    response.status(500).json({ error: exception.message });
  }
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
