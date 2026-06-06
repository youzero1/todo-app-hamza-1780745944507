import HeroBanner from '@/components/HeroBanner';
import AddTodoForm from '@/components/AddTodoForm';
import TodoFilter from '@/components/TodoFilter';
import TodoItemCard from '@/components/TodoItemCard';
import { useTodos } from '@/hooks/useTodos';
import { ClipboardList } from 'lucide-react';

export default function HomePage() {
  const {
    filteredTodos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    clearCompleted,
    activeCount,
    completedCount,
  } = useTodos();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <HeroBanner />

        <div className="bg-white/80 backdrop-blur rounded-2xl shadow-lg p-6">
          <AddTodoForm onAdd={addTodo} />

          <TodoFilter
            filter={filter}
            setFilter={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />

          {filteredTodos.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <ClipboardList size={48} className="mb-4 text-blue-200" />
              <p className="text-lg font-medium">No tasks here!</p>
              <p className="text-sm mt-1">
                {filter === 'all'
                  ? 'Add your first task above.'
                  : filter === 'active'
                  ? 'No active tasks.'
                  : 'No completed tasks yet.'}
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filteredTodos.map((todo) => (
                <TodoItemCard
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          Tasks are saved in your browser automatically.
        </p>
      </div>
    </div>
  );
}
