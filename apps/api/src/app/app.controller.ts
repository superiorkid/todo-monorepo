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
} from '@nestjs/common';
import { AppService } from './app.service';
import { TodoDTO } from './todo.dto';

@Controller('todos')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('')
  getTodos() {
    return this.appService.getTodos();
  }

  @Post('')
  @HttpCode(HttpStatus.CREATED)
  createTodo(@Body() todoDto: TodoDTO) {
    return this.appService.createTodo(todoDto);
  }

  @Get(':id')
  detailTodo(@Param() id: string) {
    return this.appService.detailTodo(id);
  }

  @Delete(':id')
  deleteTodo(@Param() id: string) {
    return this.appService.deleteTodo(id);
  }

  @Put(':id/mark-as-completed')
  markAsCompleted(@Param() id: string) {
    return this.appService.markAsCompleted(id);
  }
}
