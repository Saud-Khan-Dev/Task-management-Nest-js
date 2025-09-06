import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { TaskEntity } from './task.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTAskDto } from './dto/create-task.dto';
import { TaskStatus } from './task-status.enum';
import { SearchTaskDto } from './dto/search-task.dto';
import { UserEntity } from 'src/auth/user.entity';
@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity) private repo: Repository<TaskEntity>,
  ) {}

  async getTaskById(id: string, user: UserEntity): Promise<TaskEntity> {
    const found = await this.repo.findOne({ where: { id, user } });

    if (!found) {
      throw new NotFoundException(`Task with id ${id} is not found`);
    }
    return found;
  }

  async creatreTask(
    payload: CreateTAskDto,
    user: UserEntity,
  ): Promise<TaskEntity> {
    const { title, description } = payload;
    const task = this.repo.create({
      title,
      description,
      status: TaskStatus.OPEN,
      user,
    });

    return await this.repo.save(task);
  }

  async deleteTask(id: string, user: UserEntity): Promise<TaskEntity> {
    const found = await this.repo.findOne({ where: { id, user } });

    if (!found) {
      throw new NotFoundException(`Task with id ${id} is not found`);
    }

    return this.repo.remove(found);
  }

  async updateTask(
    id: string,
    attr: Partial<TaskEntity>,
    user: UserEntity,
  ): Promise<TaskEntity> {
    const task = await this.getTaskById(id, user);
    Object.assign(task, attr);
    return await this.repo.save(task);
  }

  async getTasks(
    taskFilter: SearchTaskDto,
    user: UserEntity,
  ): Promise<TaskEntity[]> {
    const { search, status } = taskFilter;

    const qurey = this.repo.createQueryBuilder('task');
    qurey.where({ user });

    if (status) {
      qurey.andWhere('task.status = :status', { status });
    }

    if (search) {
      qurey.andWhere(
        '(LOWER (task.title) LIKE LOWER (:search) OR LOWER (task.description) LIKE LOWER (:search))',
        { search: `%${search}%` },
      );
    }

    return await qurey.getMany();
  }
}
