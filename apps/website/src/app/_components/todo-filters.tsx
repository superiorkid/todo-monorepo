'use client';

import { OrderByEnum, StatusEnum } from '@/enums/filters.enum';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Input,
} from '@todo-monorepo/ui';
import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  CheckCircle2Icon,
  CircleIcon,
  ClockIcon,
  FilterIcon,
  SearchIcon,
} from 'lucide-react';
import { parseAsStringEnum, useQueryState } from 'nuqs';

const TodoFilters = () => {
  const [search, setSearch] = useQueryState('search', {
    defaultValue: '',
    clearOnDefault: true,
  });

  const [status, setStatus] = useQueryState(
    'status',
    parseAsStringEnum<StatusEnum>(Object.values(StatusEnum)).withDefault(
      StatusEnum.all
    )
  );
  const [orderBy, setOrderBy] = useQueryState(
    'order',
    parseAsStringEnum<OrderByEnum>(Object.values(OrderByEnum)).withDefault(
      OrderByEnum.dateDesc
    )
  );

  return (
    <div className="flex justify-between items-center gap-6 max-w-xl w-full">
      <div className="relative">
        <Input
          className="peer ps-9"
          placeholder="Search..."
          type="search"
          value={search || ''}
          onChange={(event) => setSearch(event.target.value)}
        />
        <div className="text-muted-foreground/80 pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 peer-disabled:opacity-50">
          <SearchIcon size={16} />
        </div>
      </div>

      <div className="flex gap-2 items-center">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <ArrowUpDownIcon className="h-4 w-4" />
              {orderBy ? (
                <span className="capitalize">
                  {orderBy.replace(/([A-Z])/g, ' $1').trim()}
                </span>
              ) : (
                'Order by'
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Sort Options</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {Object.entries(OrderByEnum).map(([key, value]) => (
              <DropdownMenuItem
                key={key}
                className="gap-2"
                onClick={() => setOrderBy(value)}
              >
                {value.includes('Asc') ? (
                  <ArrowUpIcon className="h-4 w-4" />
                ) : (
                  <ArrowDownIcon className="h-4 w-4" />
                )}
                {value
                  .replace(/([A-Z])/g, ' $1')
                  .replace(/Asc$/, '(Ascending)')
                  .replace(/Desc$/, '(Descending)')
                  .trim()}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2 capitalize">
              <FilterIcon className="h-4 w-4" />
              {status ? (
                <span className="flex items-center gap-1">
                  <span className="font-medium">
                    {status.replace('-', ' ')}
                  </span>
                </span>
              ) : (
                'Status'
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {Object.entries(StatusEnum).map(([key, value]) => (
              <DropdownMenuItem
                key={key}
                className="gap-2"
                onClick={() => setStatus(value)}
              >
                {value === StatusEnum.all && (
                  <CircleIcon className="h-4 w-4 text-blue-500" />
                )}
                {value === StatusEnum.completed && (
                  <CheckCircle2Icon className="h-4 w-4 text-green-500" />
                )}
                {value === StatusEnum.pending && (
                  <ClockIcon className="h-4 w-4 text-yellow-500" />
                )}
                {value}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
};

export default TodoFilters;
