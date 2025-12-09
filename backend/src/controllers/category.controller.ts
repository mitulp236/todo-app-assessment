import { Request, Response } from 'express';
import { database } from '../utils/database';
import { Category, CreateCategoryDto } from '../models/category.model';
import { v4 as uuidv4 } from 'uuid';

export const getAllCategories = (req: Request, res: Response): void => {
  try {
    const categories = database.getCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
};

export const getCategoryById = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const category = database.getCategoryById(id);

    if (!category) {
      res.status(404).json({ error: 'Category not found' });
      return;
    }

    res.json(category);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch category' });
  }
};

export const createCategory = (req: Request, res: Response): void => {
  try {
    const createCategoryDto: CreateCategoryDto = req.body;

    const newCategory: Category = {
      id: uuidv4(),
      name: createCategoryDto.name,
      createdAt: new Date().toISOString(),
    };

    const createdCategory = database.createCategory(newCategory);
    res.status(201).json(createdCategory);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create category' });
  }
};

export const deleteCategory = (req: Request, res: Response): void => {
  try {
    const { id } = req.params;
    const deleted = database.deleteCategory(id);

    if (!deleted) {
      res.status(400).json({
        error: 'Cannot delete category. Either the category does not exist or it has associated todos.'
      });
      return;
    }

    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete category' });
  }
};
