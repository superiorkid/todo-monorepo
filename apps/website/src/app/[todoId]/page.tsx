import { getQueryClient } from '@/lib/query-client';
import { todoKeys } from '@/lib/query-keys';
import { detailTodo } from '@/server/todo.server';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import DetailTodo from './_components/detail-todo';

interface DetailTodoPageProps {
  params: Promise<{ todoId: string }>;
}

const DetailTodoPage = async ({ params }: DetailTodoPageProps) => {
  const { todoId } = await params;
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: todoKeys.detail(todoId),
    queryFn: async () => detailTodo(todoId),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div>
        <DetailTodo todoId={todoId} />
        {/* TODO: back to previous page here */}
      </div>
    </HydrationBoundary>
  );
};

export default DetailTodoPage;
