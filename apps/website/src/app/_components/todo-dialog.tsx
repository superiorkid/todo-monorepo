'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from '@todo-monorepo/ui';
import TodoForm from './todo-form';

interface TodoDialogProps {
  children: React.ReactNode;
}

const TodoDialog = ({ children }: TodoDialogProps) => {
  return (
    <Dialog>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogPortal>
        <DialogOverlay className="fixed inset-0 bg-black/50 backdrop-blur-xs" />
        <DialogContent
          className="top-[8%] left-[50%] translate-x-[-50%] translate-y-[-0%] data-[state=open]:slide-in-from-top-90 data-[state=closed]:slide-out-to-top-90 duration-400 space-y-6"
          onInteractOutside={(event) => event.preventDefault()}
        >
          <DialogHeader>
            <DialogTitle>Create Todo?</DialogTitle>
            <DialogDescription>Create todo description</DialogDescription>
          </DialogHeader>

          <TodoForm />
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
};

export default TodoDialog;
