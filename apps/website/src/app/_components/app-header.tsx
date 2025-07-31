import Link from 'next/link';
import React from 'react';
import TodoDialog from './todo-dialog';
import { Button, Separator } from '@todo-monorepo/ui';
import { PlusIcon } from 'lucide-react';

const AppHeader = () => {
  return (
    <header className="sticky top-0 bg-background">
      <nav className="flex justify-center items-center h-33">
        <Link href="/">
          <h1 className="text-4xl font-bold">/TODO-NX/</h1>
        </Link>
      </nav>
      <div className="py-6">
        <TodoDialog>
          <Button className="w-full" variant="outline">
            <PlusIcon size={16} strokeWidth={2} />
            Create Todo
          </Button>
        </TodoDialog>
      </div>
      <Separator className="mt-2 mb-5" />
    </header>
  );
};

export default AppHeader;
