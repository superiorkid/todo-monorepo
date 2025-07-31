'use server';

import { TTodoSchema } from '@/app/todo-schema';
import { OrderByEnum, StatusEnum } from '@/enums/filters.enum';
import http from '@/lib/http';
import { ApiResponse } from '@/types/api-response';
import { Todo } from '@todo-monorepo/shared-data-access';

export async function getTodos(params?: {
  search?: string;
  status?: StatusEnum;
  orderBy?: OrderByEnum;
}) {
  try {
    const searchParams = new URLSearchParams();

    if (params?.search) searchParams.append('search', params.search);
    if (params?.orderBy) searchParams.append('order_by', params.orderBy);
    if (params?.status && params.status !== StatusEnum.all)
      searchParams.append('status', params.status);

    const todos = await http
      .get('todos', { searchParams })
      .json<ApiResponse<Todo[]>>();
    return todos;
  } catch (error) {
    console.error((error as Error).message);
    throw new Error('failed to get todos');
  }
}

export async function detailTodo(id: string) {
  try {
    const todo = await http.get(`todos/${id}`).json<ApiResponse<Todo>>();
    return todo;
  } catch (error) {
    console.error((error as Error).message);
    throw new Error('failed to get detail todo');
  }
}

export async function createTodo(values: TTodoSchema) {
  try {
    const todo = await http.post('todos', { json: values }).json<ApiResponse>();
    return todo;
  } catch (error) {
    console.error((error as Error).message);
    throw new Error('failed to create todo');
  }
}

export async function deleteTodo(id: string) {
  try {
    const todo = await http.delete(`todos/${id}`).json<ApiResponse>();
    return todo;
  } catch (error) {
    console.error((error as Error).message);
    throw new Error('failed to delete todo');
  }
}

export async function markTodoAsCompleted(id: string) {
  try {
    const todo = await http
      .put(`todos/${id}/mark-as-completed`)
      .json<ApiResponse>();
    return todo;
  } catch (error) {
    console.error((error as Error).message);
    throw new Error('failed to mark todo as completed');
  }
}

export async function markTodoAsInCompleted(id: string) {
  try {
    const todo = await http
      .put(`todos/${id}/mark-as-incompleted`)
      .json<ApiResponse>();
    return todo;
  } catch (error) {
    console.error((error as Error).message);
    throw new Error('failed to mark todo as completed');
  }
}
