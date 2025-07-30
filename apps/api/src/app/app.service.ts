import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '@todo-monorepo/shared-data-access';
import { TodoDTO } from './todo.dto';

@Injectable()
export class AppService {
  constructor(private database: PrismaService) {}

  async createTodo(todoDto: TodoDTO) {
    const { title, description, dueDate } = todoDto;
    try {
      await this.database.todo.create({
        data: { title, description, dueDate },
      });
      return {
        success: true,
        message: 'create todo successfully',
      };
    } catch (error) {
      console.error((error as Error).message);
      throw new InternalServerErrorException('Failed to create todo.');
    }
  }

  async getTodos() {
    try {
      const todos = await this.database.todo.findMany({
        orderBy: { createdAt: 'desc' },
      });

      return {
        success: true,
        message: 'get todos successfully',
        data: todos,
      };
    } catch (error) {
      console.error((error as Error).message);
      throw new InternalServerErrorException('Failed to get todos.');
    }
  }

  async detailTodo(id: string) {
    try {
      const todo = await this.database.todo.findFirst({ where: { id } });
      if (!todo) throw new NotFoundException('todo not found');
      return {
        success: true,
        message: 'get detail todo successfully',
        data: todo,
      };
    } catch (error) {
      console.error((error as Error).message);
      throw new InternalServerErrorException('Failed to get detail todo.');
    }
  }

  async deleteTodo(id: string) {
    const todo = await this.database.todo.findFirst({ where: { id } });
    if (!todo) throw new NotFoundException('todo not found');
    try {
      await this.database.todo.delete({ where: { id: todo.id } });
      return {
        success: true,
        message: 'delete todo successfully',
        data: todo,
      };
    } catch (error) {
      console.error((error as Error).message);
      throw new InternalServerErrorException('Failed to delete todo.');
    }
  }

  async markAsCompleted(id: string) {
    const todo = await this.database.todo.findFirst({ where: { id } });
    if (!todo) throw new NotFoundException('todo not found');
    try {
      await this.database.todo.update({
        where: { id: todo.id },
        data: { status: 'COMPLETED' },
      });
      return {
        success: true,
        message: 'update todo as completed successfully',
      };
    } catch (error) {
      console.error((error as Error).message);
      throw new InternalServerErrorException('Failed to todo as completed.');
    }
  }
}
