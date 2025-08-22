import React from 'react';
import { CategoryRepositoryImpl } from '../../../Data/repositories/CategoryRepository'
import { Category } from '../../entities/Category';

const {createWithoutImage} = new CategoryRepositoryImpl();

export const CreateCategoryUseCase = async (category: Category) => {
  return await createWithoutImage(category);
};
