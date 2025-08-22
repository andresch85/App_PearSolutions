import React, { useState } from 'react'
import { Category } from '../../../../../Domain/entities/Category';
import { GetAllCategoryUseCase } from '../../../../../Domain/useCases/category/GetAllCategory';

//import { DeleteCategoryUseCase } from '../../../../../Domain/useCases/category/DeleteCategory';
//import { CategoryContext } from '../../../../context/CategoryContext';

const AdminCategoryListViewModel = () => {

    
    const [categories, setCategories ]= useState<Category[]>([]);


   
     const getCategories = async () => {
        const result = await GetAllCategoryUseCase();
        console.log('Categories: ' + JSON.stringify(result))
        setCategories(result);
    }

    return {
        categories,
       getCategories
         
    }
}

export default AdminCategoryListViewModel;