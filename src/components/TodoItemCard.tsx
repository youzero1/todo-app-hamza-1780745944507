import clsx from 'clsx';
import { Trash2, CheckCircle, Circle } from 'lucide-react';
import { TodoItem, Priority } from '@/types';

type TodoItemCardProps = {
  todo: TodoItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
};

const priorityConfig: Record<Priority, { label: string; className: string }> = {
  low: { label: 'Low', className: 'bg-green-100 text-green-700' },
  medium: { label: 'Medium', className: 'bg-yellow-100 text-yellow-700' },
  high: { label: 'High', className: 'bg-red-100 text-red-700' },
};

export default function TodoItemCard({ todo, onToggle, onDelete }: TodoItemCardProps) {
  const pConfig = priorityConfig[todo.priority];

  return (
    <div
      className={clsx(
        'flex items-center gap-3 px-4 py-4 rounded-xl border shadow-sm transition-all group',
        todo.completed
          ? 'bg-gray-50 border-gray-200 opacity-70'
          : 'bg-white border-blue-100 hover:shadow-md'
      )}
    >
      <button
        onClick={() => onToggle(todo.id)}
        className="text-blue-400 hover:text-blue-600 transition-colors flex-shrink-0"
        aria-label={todo.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {todo.completed ? (
          <CheckCircle size={24} className="text-blue-500" />
        ) : (
          <Circle size={24} />
        )}
      </button>

      <span
        className={clsx(
          'flex-1 text-base',
          todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
        )}
      >
        {todo.text}
      </span>

      <span
        className={clsx(
          'text-xs font-semibold px-2 py-1 rounded-full',
          pConfig.className
        )}
      >
        {pConfig.label}
      </span>

      <button
        onClick={() => onDelete(todo.id)}
        className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
        aria-label="Delete task"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
