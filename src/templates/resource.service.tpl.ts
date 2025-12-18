
export const resourceServiceTpl = (n: string) => `
import { Injectable } from '@nestjs/common';
import { Create${cap(n)}Dto } from './dto/create-${n}.dto';
import { Update${cap(n)}Dto } from './dto/update-${n}.dto';

@Injectable()
export class ${cap(n)}Service {
  create(dto: Create${cap(n)}Dto) {
    return dto;
  }

  findAll() {
    return [];
  }

  findOne(id: number) {
    return { id };
  }

  update(id: number, dto: Update${cap(n)}Dto) {
    return { id, ...dto };
  }

  remove(id: number) {
    return { id };
  }
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
