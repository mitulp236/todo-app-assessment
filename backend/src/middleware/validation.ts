import { Request, Response, NextFunction } from 'express';

export const validateTodoCreate = (req: Request, res: Response, next: NextFunction) => {
  const { title, description, dueDate, categoryId } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    res.status(400).json({ error: 'Title is required' });
    return;
  }

  if (!description || typeof description !== 'string') {
    res.status(400).json({ error: 'Description is required' });
    return;
  }

  if (!dueDate || typeof dueDate !== 'string') {
    res.status(400).json({ error: 'Due date is required' });
    return;
  }

  const date = new Date(dueDate);
  if (isNaN(date.getTime())) {
    res.status(400).json({ error: 'Invalid due date' });
    return;
  }

  if (!categoryId || typeof categoryId !== 'string') {
    res.status(400).json({ error: 'Category ID is required' });
    return;
  }

  next();
};

export const validateTodoUpdate = (req: Request, res: Response, next: NextFunction) => {
  const { title, description, dueDate, categoryId, completed } = req.body;

  if (title !== undefined && (typeof title !== 'string' || title.trim().length === 0)) {
    res.status(400).json({ error: 'Invalid title' });
    return;
  }

  if (description !== undefined && typeof description !== 'string') {
    res.status(400).json({ error: 'Invalid description' });
    return;
  }

  if (dueDate !== undefined) {
    if (typeof dueDate !== 'string') {
      res.status(400).json({ error: 'Invalid due date' });
      return;
    }
    const date = new Date(dueDate);
    if (isNaN(date.getTime())) {
      res.status(400).json({ error: 'Invalid due date format' });
      return;
    }
  }

  if (categoryId !== undefined && typeof categoryId !== 'string') {
    res.status(400).json({ error: 'Invalid category ID' });
    return;
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    res.status(400).json({ error: 'Completed must be boolean' });
    return;
  }

  next();
};

export const validateCategoryCreate = (req: Request, res: Response, next: NextFunction) => {
  const { name } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    res.status(400).json({ error: 'Category name is required' });
    return;
  }

  next();
};
