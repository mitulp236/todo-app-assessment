import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import {
  fetchTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  setFilter,
  setSortBy,
} from './store/todoSlice';
import { fetchCategories, createCategory } from './store/categorySlice';
import TodoList from './components/TodoList';
import TodoForm from './components/TodoForm';
import FilterBar from './components/FilterBar';
import CategoryForm from './components/CategoryForm';
import type { Todo, CreateTodoDto, UpdateTodoDto, FilterStatus, SortOption } from './types/index';
import './App.css';

const App = () => {
  const dispatch = useAppDispatch();
  const { todos, loading, error, filter, sortBy } = useAppSelector((state) => state.todos);
  const { categories } = useAppSelector((state) => state.categories);

  const [showTodoForm, setShowTodoForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  useEffect(() => {
    const filterParam = filter !== 'all' ? filter : undefined;
    dispatch(fetchTodos({ filter: filterParam, sortBy }));
  }, [dispatch, filter, sortBy]);

  const handleCreateOrUpdateTodo = async (data: CreateTodoDto | { id: string; updates: UpdateTodoDto }) => {
    if ('id' in data) {
      await dispatch(updateTodo(data));
      setEditingTodo(null);
    } else {
      await dispatch(createTodo(data));
    }
    setShowTodoForm(false);
  };

  const handleToggleComplete = (id: string, completed: boolean) => {
    dispatch(updateTodo({ id, updates: { completed } }));
  };

  const handleEditTodo = (todo: Todo) => {
    setEditingTodo(todo);
    setShowTodoForm(true);
  };

  const handleDeleteTodo = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      await dispatch(deleteTodo(id));
    }
  };

  const handleCreateCategory = async (categoryData: { name: string }) => {
    await dispatch(createCategory(categoryData));
    setShowCategoryForm(false);
  };

  const handleFilterChange = (newFilter: FilterStatus) => {
    dispatch(setFilter(newFilter));
  };

  const handleSortChange = (newSort: SortOption) => {
    dispatch(setSortBy(newSort));
  };

  const handleCancelForm = () => {
    setShowTodoForm(false);
    setEditingTodo(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo Application</h1>
        <div className="header-actions">
          <button
            onClick={() => setShowCategoryForm(!showCategoryForm)}
            className="btn btn-secondary"
          >
            {showCategoryForm ? 'Hide' : 'Add Category'}
          </button>
          <button
            onClick={() => {
              setEditingTodo(null);
              setShowTodoForm(!showTodoForm);
            }}
            className="btn btn-primary"
          >
            {showTodoForm ? 'Hide Form' : 'New Todo'}
          </button>
        </div>
      </header>

      <main className="app-main">
        {showCategoryForm && (
          <div className="form-container">
            <CategoryForm onSubmit={handleCreateCategory} />
          </div>
        )}

        {showTodoForm && (
          <div className="form-container">
            <TodoForm
              categories={categories}
              editingTodo={editingTodo}
              onSubmit={handleCreateOrUpdateTodo}
              onCancel={handleCancelForm}
            />
          </div>
        )}

        <FilterBar
          filter={filter}
          sortBy={sortBy}
          onFilterChange={handleFilterChange}
          onSortChange={handleSortChange}
        />

        {loading && <div className="loading">Loading todos...</div>}
        {error && <div className="error">Error: {error}</div>}

        {!loading && !error && (
          <TodoList
            todos={todos}
            categories={categories}
            onToggleComplete={handleToggleComplete}
            onEdit={handleEditTodo}
            onDelete={handleDeleteTodo}
          />
        )}
      </main>
    </div>
  );
};

export default App;
