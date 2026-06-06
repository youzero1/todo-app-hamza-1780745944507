import clsx from 'clsx';
import { FilterType } from '@/types';

type TodoFilterProps = {
  filter: FilterType;
  setFilter: (f: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
};

const FILTERS: { label: string; value: FilterType }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
];

export default function TodoFilter({
  filter,
  setFilter,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFilterProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-5">
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={clsx(
              'px-4 py-2 rounded-lg text-sm font-medium transition-all',
              filter === f.value
                ? 'bg-blue-600 text-white shadow'
                : 'bg-white text-gray-600 border border-gray-200 hover:bg-blue-50'
            )}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-4 text-sm text-gray-500">
        <span>{activeCount} active</span>
        {completedCount > 0 && (
          <button
            onClick={onClearCompleted}
            className="text-red-400 hover:text-red-600 transition-colors font-medium"
          >
            Clear completed ({completedCount})
          </button>
        )}
      </div>
    </div>
  );
}
