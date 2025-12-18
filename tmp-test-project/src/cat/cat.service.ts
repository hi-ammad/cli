
import { Injectable } from '@nestjs/common';
import { CreateCatDto } from './dto/create-cat.dto';
import { UpdateCatDto } from './dto/update-cat.dto';

@Injectable()
export class CatService {
  create(dto: CreateCatDto) {
    return dto;
  }

  findAll() {
    return [];
  }

  findOne(id: number) {
    return { id };
  }

  update(id: number, dto: UpdateCatDto) {
    return { id, ...dto };
  }

  remove(id: number) {
    return { id };
  }
}
