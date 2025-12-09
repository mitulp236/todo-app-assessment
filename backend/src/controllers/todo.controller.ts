import { Request, Response } from 'express';
import { database } from '../utils/database';
import { v4 as uuidv4 } from 'uuid';

export const getAllTodos = (req: Request, res: Response) => {
  try {
    const { status, sortBy } = req.query;
    let todos = database.getTodos();

    if (status === 'active') {
      todos = todos.filter(todo => !todo.completed);
    } else if (status === 'completed') {
      todos = todos.filter(todo => todo.completed);
    }

    if (sortBy === 'dueDate') {
      todos.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());
    } else if (sortBy === 'createdAt') {
      todos.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    }

    res.json(todos);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todos' });
  }
};

export const getTodoById = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const todo = database.getTodoById(id);

    if (!todo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    res.json(todo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch todo' });
  }
};

export const createTodo = (req: Request, res: Response) => {
  try {
    const createTodoDto = req.body;

    const category = database.getCategoryById(createTodoDto.categoryId);
    if (!category) {
      res.status(400).json({ error: 'Category not found' });
      return;
    }

    const newTodo = {
      id: uuidv4(),
      ...createTodoDto,
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const createdTodo = database.createTodo(newTodo);
    res.status(201).json(createdTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create todo' });
  }
};

export const updateTodo = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updateTodoDto = req.body;

    if (updateTodoDto.categoryId) {
      const category = database.getCategoryById(updateTodoDto.categoryId);
      if (!category) {
        res.status(400).json({ error: 'Category not found' });
        return;
      }
    }

    const updatedTodo = database.updateTodo(id, updateTodoDto);

    if (!updatedTodo) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    res.json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update todo' });
  }
};

export const deleteTodo = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = database.deleteTodo(id);

    if (!deleted) {
      res.status(404).json({ error: 'Todo not found' });
      return;
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete todo' });
  }
};
