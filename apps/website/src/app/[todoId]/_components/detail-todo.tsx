'use client';

import { useDetailTodo } from '@/hooks/tanstack/todo';
import { AlertCircleIcon } from 'lucide-react';

interface DetailTodoProps {
  todoId: string;
}

const DetailTodo = ({ todoId }: DetailTodoProps) => {
  const { todo, isPending, isError } = useDetailTodo(todoId);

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
    <div className="flex justify-between items-start mb-4">
      <div className="space-y-1">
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

      <div className="flex space-x-2">
        {/* <button
          onClick={handleMarkComplete}
          className={`px-3 py-1 rounded ${
            completed ? 'bg-green-500' : 'bg-yellow-500'
          } text-white`}
        >
          {completed ? 'Pending' : 'Complete'}
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1 bg-red-500 text-white rounded"
        >
          Delete
        </button> */}
      </div>
    </div>
  );
};

export default DetailTodo;
