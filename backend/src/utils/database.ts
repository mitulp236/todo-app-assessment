import { Todo } from '../models/todo.model';
import { Category } from '../models/category.model';

class InMemoryDatabase {
  private todos: Map<string, Todo> = new Map();
  private categories: Map<string, Category> = new Map();

  constructor() {
    this.seedData();
  }

  private seedData() {
    const defaultCategories = [
      {
        id: '1',
        name: 'Personal',
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        name: 'Work',
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        name: 'Shopping',
        createdAt: new Date().toISOString()
      }
    ];

    defaultCategories.forEach(category => {
      this.categories.set(category.id, category);
    });
  }

  getTodos(): Todo[] {
    return Array.from(this.todos.values());
  }

  getTodoById(id: string): Todo | undefined {
    return this.todos.get(id);
  }

  createTodo(todo: Todo): Todo {
    this.todos.set(todo.id, todo);
    return todo;
  }

  updateTodo(id: string, updates: Partial<Todo>): Todo | undefined {
    const todo = this.todos.get(id);
    if (!todo) return undefined;

    const updatedTodo = { ...todo, ...updates, updatedAt: new Date().toISOString() };
    this.todos.set(id, updatedTodo);
    return updatedTodo;
  }

  deleteTodo(id: string): boolean {
    return this.todos.delete(id);
  }

  getCategories(): Category[] {
    return Array.from(this.categories.values());
  }

  getCategoryById(id: string): Category | undefined {
    return this.categories.get(id);
  }

  createCategory(category: Category): Category {
    this.categories.set(category.id, category);
    return category;
  }

  deleteCategory(id: string): boolean {
    const todosInCategory = Array.from(this.todos.values()).filter(
      (todo) => todo.categoryId === id
    );

    if (todosInCategory.length > 0) {
      return false;
    }

    return this.categories.delete(id);
  }
}

export const database = new InMemoryDatabase();
