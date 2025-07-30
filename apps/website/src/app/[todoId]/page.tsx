'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';

const DetailTodoPage = () => {
  const router = useRouter();
  const [completed, setCompleted] = useState(false);

  const handleMarkComplete = () => {
    setCompleted((prev) => !prev);
  };

  const handleDelete = () => {
    router.back();
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <div className="flex justify-between items-start mb-4">
        <div className="space-y-1">
          <h1
            className={`text-2xl font-bold ${
              completed ? 'line-through text-gray-400' : ''
            }`}
          >
            Buy Groceries
          </h1>
          <p
            className={`${
              completed ? 'line-through text-gray-400' : 'text-gray-700'
            }`}
          >
            Buy groceries description
          </p>
        </div>

        <div className="flex space-x-2">
          <button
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
          </button>
        </div>
      </div>

      <button
        onClick={() => router.back()}
        className="px-3 py-1 bg-blue-500 text-white rounded"
      >
        Go Back
      </button>
    </div>
  );
};

export default DetailTodoPage;
