import { useState, useEffect } from 'react';
import type { Todo, Category, CreateTodoDto, UpdateTodoDto } from '../types/index';

interface TodoFormProps {
  categories: Category[];
  editingTodo?: Todo | null;
  onSubmit: (todo: CreateTodoDto | { id: string; updates: UpdateTodoDto }) => void;
  onCancel: () => void;
}

const TodoForm = ({ categories, editingTodo, onSubmit, onCancel }: TodoFormProps) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    categoryId: '',
  });

  useEffect(() => {
    if (editingTodo) {
      setFormData({
        title: editingTodo.title,
        description: editingTodo.description,
        dueDate: editingTodo.dueDate.split('T')[0],
        categoryId: editingTodo.categoryId,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        categoryId: categories[0]?.id || '',
      });
    }
  }, [editingTodo, categories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim() || !formData.dueDate || !formData.categoryId) {
      alert('Please fill in all fields');
      return;
    }

    const todoData = {
      ...formData,
      dueDate: new Date(formData.dueDate).toISOString(),
    };

    if (editingTodo) {
      onSubmit({ id: editingTodo.id, updates: todoData });
    } else {
      onSubmit(todoData);
    }

    setFormData({ title: '', description: '', dueDate: '', categoryId: categories[0]?.id || '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <h2>{editingTodo ? 'Edit Todo' : 'Create New Todo'}</h2>

      <div className="form-group">
        <label htmlFor="title">Title</label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter todo title"
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter todo description"
          rows={4}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="dueDate">Due Date</label>
        <input
          type="date"
          id="dueDate"
          name="dueDate"
          value={formData.dueDate}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="categoryId">Category</label>
        <select
          id="categoryId"
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          required
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {editingTodo ? 'Update Todo' : 'Create Todo'}
        </button>
        <button type="button" onClick={onCancel} className="btn btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TodoForm;
