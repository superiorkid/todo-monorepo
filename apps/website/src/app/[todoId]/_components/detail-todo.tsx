'use client';

import DeleteTodoConfirm from '@/app/_components/delete-todo-confirm';
import {
  useDetailTodo,
  useMarkTodoAsCompleted,
  useMarkTodoAsInCompleted,
} from '@/hooks/tanstack/todo';
import { Button, buttonVariants } from '@todo-monorepo/ui';
import { cn } from '@todo-monorepo/utils';
import { format } from 'date-fns';
import {
  AlertCircleIcon,
  CheckIcon,
  ChevronLeftIcon,
  RefreshCwIcon,
  Trash2Icon,
} from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface DetailTodoProps {
  todoId: string;
}

const DetailTodo = ({ todoId }: DetailTodoProps) => {
  const router = useRouter();
  const { todo, isPending, isError } = useDetailTodo(todoId);

  const { markTodoAsCompletedMutation, isPending: markTodoAsCompletedPending } =
    useMarkTodoAsCompleted();
  const {
    markTodoAsInCompletedMutation,
    isPending: markTodoAsInCompletedPending,
  } = useMarkTodoAsInCompleted();

  if (isPending) {
    return (
      <div className="flex items-center justify-center h-20 text-gray-500">
        Loading...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center h-20 text-red-500 space-y-2">
        <AlertCircleIcon size={25} className="mb-2" />
        <p>Failed to get todos. Something went wrong.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Link href="/" className={cn(buttonVariants({ variant: 'outline' }))}>
        <ChevronLeftIcon size={16} strokeWidth={2} className="mr-1" />
        Back to List
      </Link>

      <div className="flex justify-between items-start mb-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                todo?.data?.status === 'COMPLETED'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {todo?.data?.status === 'COMPLETED' ? 'Completed' : 'Pending'}
            </span>
            {todo?.data?.dueDate && (
              <span className="text-sm text-gray-500">
                Due: {format(new Date(todo.data.dueDate), 'MMM dd, yyyy')}
              </span>
            )}
          </div>

          <h1
            className={`text-2xl font-bold ${
              todo?.data?.status === 'COMPLETED'
                ? 'line-through text-gray-400'
                : ''
            }`}
          >
            {todo?.data?.title}
          </h1>

          <p
            className={`${
              todo?.data?.status === 'COMPLETED'
                ? 'line-through text-gray-400'
                : 'text-gray-700'
            }`}
          >
            {todo?.data?.description}
          </p>
        </div>

        <div className="flex flex-col space-y-2">
          <Button
            variant={todo?.data?.status === 'COMPLETED' ? 'outline' : 'default'}
            onClick={() => {
              const todoId = todo?.data?.id || '';
              if (todo?.data?.status === 'COMPLETED') {
                markTodoAsInCompletedMutation(todoId);
              } else {
                markTodoAsCompletedMutation(todoId);
              }
            }}
            disabled={
              markTodoAsCompletedPending || markTodoAsInCompletedPending
            }
          >
            {todo?.data?.status === 'COMPLETED' ? (
              <>
                <RefreshCwIcon className="mr-2 h-4 w-4" />
                Mark Pending
              </>
            ) : (
              <>
                <CheckIcon className="mr-2 h-4 w-4" />
                Mark Complete
              </>
            )}
          </Button>

          <DeleteTodoConfirm
            todoId={todo?.data?.id || ''}
            onCompleteAction={() => router.push('/')}
          >
            <Button
              variant="destructive"
              disabled={
                markTodoAsCompletedPending || markTodoAsInCompletedPending
              }
            >
              <Trash2Icon className="mr-2 h-4 w-4" />
              Delete
            </Button>
          </DeleteTodoConfirm>
        </div>
      </div>
    </div>
  );
};

export default DetailTodo;
