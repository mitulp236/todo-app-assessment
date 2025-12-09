import type { Todo, Category } from '../types/index';

interface TodoItemProps {
  todo: Todo;
  category?: Category;
  onToggleComplete: (id: string, completed: boolean) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: string) => void;
}

const TodoItem = ({ todo, category, onToggleComplete, onEdit, onDelete }: TodoItemProps) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const isOverdue = new Date(todo.dueDate) < new Date() && !todo.completed;

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isOverdue ? 'overdue' : ''}`}>
      <div className="todo-item-header">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onToggleComplete(todo.id, e.target.checked)}
          className="todo-checkbox"
        />
        <h3 className="todo-title">{todo.title}</h3>
        {category && <span className="todo-category">{category.name}</span>}
      </div>
      <p className="todo-description">{todo.description}</p>
      <div className="todo-item-footer">
        <span className="todo-due-date">
          Due: {formatDate(todo.dueDate)}
          {isOverdue && <span className="overdue-badge">Overdue</span>}
        </span>
        <div className="todo-actions">
          <button onClick={() => onEdit(todo)} className="btn btn-edit">
            Edit
          </button>
          <button onClick={() => onDelete(todo.id)} className="btn btn-delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoItem;
