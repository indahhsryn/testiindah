import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private todoRepo: Repository<Todo>,
  ) {}

  create(userId: number, dto: any) {
    return this.todoRepo.save({
      ...dto,
      user_id: userId,
    });
  }

  findByUser(userId: number) {
    return this.todoRepo.find({
      where: { user_id: userId },
    });
  }

  update(id: number, userId: number, dto: any) {
    return this.todoRepo.update({ id, user_id: userId }, dto);
  }

  remove(id: number, userId: number) {
    return this.todoRepo.delete({ id, user_id: userId });
  }
}
