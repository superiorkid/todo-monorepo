'use client';

import { useDeleteTodo } from '@/hooks/tanstack/todo';
import {
  AlertDialogDescription,
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertDialogFooter,
  AlertDialogCancel,
  Button,
} from '@todo-monorepo/ui';
import React, { useDebugValue, useState } from 'react';

interface DeleteTodoConfirmProps {
  children: React.ReactNode;
  todoId: string;
  onCompleteAction?: () => void;
}

const DeleteTodoConfirm = ({
  children,
  todoId,
  onCompleteAction,
}: DeleteTodoConfirmProps) => {
  const [dialogOpen, dialogToggle] = useState<boolean>(false);

  const { deleteTodoMutation, isPending } = useDeleteTodo({
    onSucces: () => {
      dialogToggle(false);
      onCompleteAction?.();
    },
  });

  return (
    <AlertDialog open={dialogOpen} onOpenChange={dialogToggle}>
      <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            account and remove your data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={isPending}
            onClick={(event) => event.stopPropagation()}
          >
            Cancel
          </AlertDialogCancel>
          <Button
            disabled={isPending}
            onClick={(event) => {
              event.stopPropagation();
              deleteTodoMutation(todoId);
            }}
          >
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteTodoConfirm;
