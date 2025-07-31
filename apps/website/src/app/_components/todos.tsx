'use client';

import { OrderByEnum, StatusEnum } from '@/enums/filters.enum';
import { useTodos } from '@/hooks/tanstack/todo';
import { AlertCircleIcon } from 'lucide-react';
import { parseAsStringEnum, useQueryState } from 'nuqs';
import TodoItem from './todo-item';

const Todos = () => {
  const [search, _setSearch] = useQueryState('search', {
    defaultValue: '',
    clearOnDefault: true,
  });

  const [status, _setStatus] = useQueryState(
    'status',
    parseAsStringEnum<StatusEnum>(Object.values(StatusEnum)).withDefault(
      StatusEnum.all
    )
  );
  const [orderBy, _setOrderBy] = useQueryState(
    'order',
    parseAsStringEnum<OrderByEnum>(Object.values(OrderByEnum)).withDefault(
      OrderByEnum.dateDesc
    )
  );

  const { todos, isPending, isError } = useTodos({
    orderBy,
    search,
    status,
  });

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
    <>
      {(todos?.data || [])?.length > 0 ? (
        <div className="divide-y divide-gray-200">
          {(todos?.data || []).map((todo, index) => (
            <TodoItem key={index} todo={todo} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
          <AlertCircleIcon size={35} />
          <p className="mt-4">You don&lsquo;t have any todos yet</p>
        </div>
      )}
    </>
  );
};

export default Todos;
