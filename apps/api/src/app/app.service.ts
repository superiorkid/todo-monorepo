import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { Prisma, PrismaService } from '@todo-monorepo/shared-data-access';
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

  async getTodos(params?: {
    search?: string;
    status?: 'PENDING' | 'COMPLETED';
    orderBy?: 'date-asc' | 'date-desc';
  }) {
    try {
      const where: Prisma.TodoWhereInput = {};
      const orderBy: Prisma.TodoOrderByWithRelationInput = {};

      if (params?.search) {
        where.title = { contains: params.search, mode: 'insensitive' };
      }

      if (params?.status) {
        where.status = params.status;
      }

      if (params?.orderBy) {
        orderBy.createdAt = params.orderBy === 'date-asc' ? 'asc' : 'desc';
      } else {
        orderBy.createdAt = 'desc';
      }

      const todos = await this.database.todo.findMany({
        where,
        orderBy,
      });

      return {
        success: true,
        message: 'Get todos successfully',
        data: todos,
      };
    } catch (error) {
      console.error((error as Error).message);
      throw new InternalServerErrorException('Failed to get todos');
    }
  }

  async detailTodo(id: string) {
    try {
      const todo = await this.database.todo.findUnique({ where: { id } });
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
    const todo = await this.database.todo.findUnique({ where: { id } });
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
    const todo = await this.database.todo.findUnique({ where: { id } });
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

  async markAsInCompleted(id: string) {
    const todo = await this.database.todo.findUnique({ where: { id } });
    if (!todo) throw new NotFoundException('todo not found');
    try {
      await this.database.todo.update({
        where: { id: todo.id },
        data: { status: 'PENDING' },
      });
      return {
        success: true,
        message: 'update todo as incompleted successfully',
      };
    } catch (error) {
      console.error((error as Error).message);
      throw new InternalServerErrorException('Failed to todo as incompleted.');
    }
  }
}
