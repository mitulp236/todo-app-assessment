import TodoItem from './TodoItem';
import type { Todo, Category } from '../types/index';

interface TodoListProps {
  todos: Todo[];
  categories: Category[];
  onToggleComplete: (id: string, completed: boolean) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const TodoList = ({ todos, categories, onToggleComplete, onEdit, onDelete }: TodoListProps) => {
  const groupedTodos = categories.reduce((acc, category) => {
    acc[category.id] = todos.filter((todo) => todo.categoryId === category.id);
    return acc;
  }, {} as Record<string, Todo[]>);

  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <p>No todos found. Create your first todo to get started!</p>
      </div>
    );
  }

  return (
    <div className="todo-list">
      {categories.map((category) => {
        const categoryTodos = groupedTodos[category.id] || [];
        if (categoryTodos.length === 0) return null;

        return (
          <div key={category.id} className="category-section">
            <h2 className="category-title">
              {category.name} ({categoryTodos.length})
            </h2>
            <div className="todos">
              {categoryTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  category={category}
                  onToggleComplete={onToggleComplete}
                  onEdit={onEdit}
                  onDelete={onDelete}
                />
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TodoList;
