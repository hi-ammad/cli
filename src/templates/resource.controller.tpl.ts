export const resourceControllerTpl = (n: string) => `
import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ${cap(n)}Service } from './${n}.service';
import { Create${cap(n)}Dto } from './dto/create-${n}.dto';
import { Update${cap(n)}Dto } from './dto/update-${n}.dto';

@Controller('${n}')
export class ${cap(n)}Controller {
  constructor(private readonly service: ${cap(n)}Service) {}

  @Post()
  create(@Body() dto: Create${cap(n)}Dto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Update${cap(n)}Dto) {
    return this.service.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(+id);
  }
}
`;

const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
