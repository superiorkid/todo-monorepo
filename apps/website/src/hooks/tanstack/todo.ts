import { TTodoSchema } from '@/app/todo-schema';
import { OrderByEnum, StatusEnum } from '@/enums/filters.enum';
import { getQueryClient } from '@/lib/query-client';
import { todoKeys } from '@/lib/query-keys';
import {
  createTodo,
  deleteTodo,
  detailTodo,
  getTodos,
  markTodoAsCompleted,
  markTodoAsInCompleted,
} from '@/server/todo.server';
import { useMutation, useQuery } from '@tanstack/react-query';

const queryClient = getQueryClient();

export function useTodos(params?: {
  search?: string;
  status?: StatusEnum;
  orderBy?: OrderByEnum;
}) {
  const { orderBy, search, status } = params || {};
  const { data, isPending, error, isError } = useQuery({
    queryKey: todoKeys.allWithFilters({ orderBy, search, status }),
    queryFn: async () => getTodos({ orderBy, search, status }),
  });

  return { todos: data, isPending, isError, error };
}

export function useDetailTodo(todoId: string) {
  const { data, isPending, error, isError } = useQuery({
    queryKey: todoKeys.detail(todoId),
    queryFn: async () => detailTodo(todoId),
    enabled: !!todoId,
  });

  return { todo: data, isPending, isError, error };
}

interface Props {
  onSucces?: () => void;
}

export function useCreateTodo(props?: Props) {
  const { onSucces } = props || {};
  const { mutate, isPending } = useMutation({
    mutationFn: async (values: TTodoSchema) => createTodo(values),
    onError: (error) => {
      console.error(error.message);
      alert('failed to create todo');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
      onSucces?.();
    },
  });

  return { createTodoMutation: mutate, isPending };
}

export function useDeleteTodo(props?: Props) {
  const { onSucces } = props || {};
  const { mutate, isPending } = useMutation({
    mutationFn: async (todoId: string) => deleteTodo(todoId),
    onError: (error) => {
      console.error(error.message);
      alert('failed to delete todo');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
      onSucces?.();
    },
  });

  return { deleteTodoMutation: mutate, isPending };
}

export function useMarkTodoAsCompleted(props?: Props) {
  const { onSucces } = props || {};
  const { mutate, isPending } = useMutation({
    mutationFn: async (todoId: string) => markTodoAsCompleted(todoId),
    onError: (error) => {
      console.error(error.message);
      alert('failed to mark todo as completed');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
      onSucces?.();
    },
  });

  return { markTodoAsCompletedMutation: mutate, isPending };
}

export function useMarkTodoAsInCompleted(props?: Props) {
  const { onSucces } = props || {};
  const { mutate, isPending } = useMutation({
    mutationFn: async (todoId: string) => markTodoAsInCompleted(todoId),
    onError: (error) => {
      console.error(error.message);
      alert('failed to mark todo as incompleted');
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: todoKeys.all });
      onSucces?.();
    },
  });

  return { markTodoAsInCompletedMutation: mutate, isPending };
}
