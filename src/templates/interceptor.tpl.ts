export const interceptorTpl = (n: string) => `
import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class ${cap(n)}Interceptor implements NestInterceptor {
  intercept(ctx: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle();
  }
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
