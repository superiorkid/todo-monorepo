'use client';

import {
  useMarkTodoAsCompleted,
  useMarkTodoAsInCompleted,
} from '@/hooks/tanstack/todo';
import { Todo } from '@todo-monorepo/shared-data-access';
import { cn } from '@todo-monorepo/utils';
import { format } from 'date-fns';
import { CheckIcon, TrashIcon, XIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import DeleteTodoConfirm from './delete-todo-confirm';

interface TodoItemProps {
  todo: Todo;
}

const TodoItem = ({ todo }: TodoItemProps) => {
  const router = useRouter();

  const { markTodoAsCompletedMutation, isPending: markTodoAsCompletedPending } =
    useMarkTodoAsCompleted();
  const {
    markTodoAsInCompletedMutation,
    isPending: markTodoAsInCompletedPending,
  } = useMarkTodoAsInCompleted();

  return (
    <div
      onClick={() => router.push(`/${todo.id}`)}
      className="flex items-center justify-between py-3 px-4 hover:bg-zinc-100 hover:cursor-pointer"
    >
      <div className="text-left min-w-0">
        <p
          className={cn(
            'line-clamp-2 break-words',
            todo.status === 'COMPLETED' && 'line-through'
          )}
        >
          {todo.title}
        </p>
      </div>

      <div className="flex items-center space-x-4 flex-shrink-0">
        {todo.dueDate && (
          <span className="text-sm text-gray-400 whitespace-nowrap">
            {format(todo.dueDate, 'LL/dd/yyyy')}
          </span>
        )}
        <div className="flex flex-row-reverse gap-1 items-center">
          <DeleteTodoConfirm todoId={todo.id}>
            <button
              onClick={(event) => event.stopPropagation()}
              aria-label="Delete todo"
              className="p-1 rounded hover:bg-gray-200 flex-shrink-0"
              disabled={
                markTodoAsInCompletedPending || markTodoAsCompletedPending
              }
            >
              <TrashIcon size={18} />
              <span className="sr-only">delete todo</span>
            </button>
          </DeleteTodoConfirm>
          <button
            onClick={(event) => {
              event.stopPropagation();
              if (todo.status === 'COMPLETED') {
                markTodoAsInCompletedMutation(todo.id);
              } else {
                markTodoAsCompletedMutation(todo.id);
              }
            }}
            aria-label="Delete todo"
            className="p-1 rounded hover:bg-gray-200 flex-shrink-0"
            disabled={
              markTodoAsInCompletedPending || markTodoAsCompletedPending
            }
          >
            {todo.status === 'COMPLETED' ? (
              <XIcon size={18} />
            ) : (
              <CheckIcon size={18} />
            )}
            <span className="sr-only">
              {todo.status === 'COMPLETED'
                ? 'mark as incompleted'
                : 'mark as completed'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
