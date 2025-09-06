import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTAskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { TaskStatus } from './task-status.enum';
import { AuthGuard } from '@nestjs/passport';
import { getUser } from 'src/auth/get-user.decorator';
import { UserEntity } from 'src/auth/user.entity';
import { Serialize } from 'src/decorator/Serialize.decorator';
import { Task } from './task';

@Serialize(Task)
@UseGuards(AuthGuard())
@Controller('tasks')
export class TasksController {
  constructor(private taskService: TasksService) {}

  @Get('/:id')
  async getTaskById(@Param('id') id: string, @getUser() user: UserEntity) {
    return await this.taskService.getTaskById(id, user);
  }

  @Post()
  async createTask(@Body() body: CreateTAskDto, @getUser() user: UserEntity) {
    return this.taskService.creatreTask(body, user);
  }

  @Delete('/:id')
  async deleteTask(@Param('id') id: string, @getUser() user: UserEntity) {
    return await this.taskService.deleteTask(id, user);
  }

  @Patch('/:id')
  async updateTask(
    @Param('id') id: string,
    @Body() body: UpdateTaskDto,
    @getUser() user: UserEntity,
  ) {
    return await this.taskService.updateTask(id, body, user);
  }

  @Get()
  async filterTask(
    @Query('search') search: string,
    @Query('status') status: TaskStatus,
    @getUser() user: UserEntity,
  ) {
    const payload = {
      search,
      status,
    };
    return await this.taskService.getTasks(payload, user);
  }
}
