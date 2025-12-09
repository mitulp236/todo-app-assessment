import { useState } from 'react';
import type { CreateCategoryDto } from '../types/index';

interface CategoryFormProps {
  onSubmit: (category: CreateCategoryDto) => void;
}

const CategoryForm = ({ onSubmit }: CategoryFormProps) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      alert('Please enter a category name');
      return;
    }

    onSubmit({ name: name.trim() });
    setName('');
  };

  return (
    <form onSubmit={handleSubmit} className="category-form">
      <div className="form-group">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New category name"
          className="category-input"
        />
        <button type="submit" className="btn btn-primary">
          Add Category
        </button>
      </div>
    </form>
  );
};

export default CategoryForm;
