
import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';

@Injectable()
export class TestguardGuard implements CanActivate {
  canActivate(ctx: ExecutionContext) { return true; }
}
