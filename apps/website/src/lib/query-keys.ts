import { OrderByEnum, StatusEnum } from '@/enums/filters.enum';

export const todoKeys = {
  all: ['todos'] as const,
  allWithFilters: (params?: {
    search?: string;
    status?: StatusEnum;
    orderBy?: OrderByEnum;
  }) => [...todoKeys.all, params] as const,
  detail: (todoId: string) => [...todoKeys.all, { todoId }] as const,
};
