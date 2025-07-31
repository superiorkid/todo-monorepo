import { getQueryClient } from '@/lib/query-client';
import { todoKeys } from '@/lib/query-keys';
import { getTodos } from '@/server/todo.server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import { Suspense } from 'react';
import TodoFilters from './_components/todo-filters';
import Todos from './_components/todos';
import { OrderByEnum, StatusEnum } from '@/enums/filters.enum';

export default async function RootPage() {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: todoKeys.allWithFilters({
      search: '',
      orderBy: OrderByEnum.dateDesc,
      status: StatusEnum.all,
    }),
    queryFn: async () => getTodos(),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense>
        <div className="space-y-8">
          <TodoFilters />
          <Todos />
        </div>
      </Suspense>
    </HydrationBoundary>
  );
}
