import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { AppService } from './app.service';
import { TodoDTO } from './todo.dto';
import { Public } from '@mguay/nestjs-better-auth';

@Controller('todos')
@Public()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getTodos(
    @Query('search') search?: string,
    @Query('status') status?: 'PENDING' | 'COMPLETED',
    @Query('order_by') orderBy?: 'date-asc' | 'date-desc'
  ) {
    return this.appService.getTodos({
      search,
      status,
      orderBy,
    });
  }

  @Post('')
  @HttpCode(HttpStatus.CREATED)
  createTodo(@Body() todoDto: TodoDTO) {
    return this.appService.createTodo(todoDto);
  }

  @Get(':id')
  detailTodo(@Param('id') id: string) {
    return this.appService.detailTodo(id);
  }

  @Delete(':id')
  deleteTodo(@Param('id') id: string) {
    return this.appService.deleteTodo(id);
  }

  @Put(':id/mark-as-completed')
  markAsCompleted(@Param('id') id: string) {
    return this.appService.markAsCompleted(id);
  }

  @Put(':id/mark-as-incompleted')
  markAsInCompleted(@Param('id') id: string) {
    return this.appService.markAsInCompleted(id);
  }
}
