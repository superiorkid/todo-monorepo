'use client';

import { AlertCircle, CheckIcon, TrashIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';

const todos = [
  { id: 1, title: 'Buy groceries', date: '2024-06-10' },
  { id: 2, title: 'Finish React project' },
  { id: 3, title: 'Call mom', date: '2024-06-12' },
  { id: 4, title: 'Book dentist appointment' },
  { id: 5, title: 'Read new book', date: '2024-06-15' },
  { id: 6, title: 'Buy groceries', date: '2024-06-10' },
  { id: 7, title: 'Finish React project' },
  { id: 8, title: 'Call mom', date: '2024-06-12' },
  { id: 9, title: 'Book dentist appointment' },
  { id: 10, title: 'Read new book', date: '2024-06-15' },
  { id: 11, title: 'Buy groceries', date: '2024-06-10' },
  { id: 22, title: 'Finish React project' },
  { id: 33, title: 'Call mom', date: '2024-06-12' },
  { id: 44, title: 'Book dentist appointment' },
  { id: 55, title: 'Read new book', date: '2024-06-15' },
  { id: 20, title: 'Read new book', date: '2024-06-15' },
  { id: 21, title: 'Buy groceries', date: '2024-06-10' },
  { id: 32, title: 'Finish React project' },
  { id: 23, title: 'Call mom', date: '2024-06-12' },
  { id: 24, title: 'Book dentist appointment' },
  { id: 25, title: 'Read new book', date: '2024-06-15' },
];

export default function RootPage() {
  const router = useRouter();
  const hasTodo = true;

  return (
    <div>
      {hasTodo ? (
        <div className="divide-y divide-gray-200">
          {todos.map(({ id, title, date }) => (
            <div
              onClick={() => router.push(`/${id}`)}
              key={id}
              className="flex items-center justify-between py-3 px-4 hover:bg-zinc-100 hover:cursor-pointer"
            >
              <div className="text-left truncate">{title}</div>
              <div className="flex items-center space-x-4">
                {date && <span className="text-sm text-gray-400">{date}</span>}
                <button
                  onClick={(event) => {
                    event.stopPropagation();
                    console.log('delete');
                  }}
                  aria-label="Delete todo"
                  className="p-1 rounded hover:bg-gray-200"
                >
                  <TrashIcon size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
          <AlertCircle size={35} />
          <p className="mt-4">You don&lsquo;t have any todos yet</p>
        </div>
      )}
    </div>
  );
}
