import { Router } from 'express';
import {
  getAllCategories,
  getCategoryById,
  createCategory,
  deleteCategory,
} from '../controllers/category.controller';
import { validateCategoryCreate } from '../middleware/validation';

const router = Router();

router.get('/', getAllCategories);
router.get('/:id', getCategoryById);
router.post('/', validateCategoryCreate, createCategory);
router.delete('/:id', deleteCategory);

export default router;
