import React, { useState } from 'react';
import { Category } from '@/src/Domain/entities/Category';
import { CategoryRepositoryImpl } from '@/src/Data/repositories/CategoryRepository';
import { CreateCategoryUseCase } from '@/src/Domain/useCases/category/CreateCategory';



const AdminCategoryCreateViewModel = () => {
    const categoryRepository = new CategoryRepositoryImpl();

    const [values, setValues] = useState({
        name: '',
        description: '',
        //image: '',
    });

    const [responseMessage, setResponseMessage] = useState('');
    const [loading, setLoading] = useState(false);

    const onChange = (property: string, value: any) => {
        setValues({ ...values, [property]: value });
    };

    const createCategory = async () => {
        setLoading(true)

        const response = await CreateCategoryUseCase(values);
        setLoading(false)
        setResponseMessage(response.message);
        resetForm();
        // if (values.name === '' || values.description === '') {
        //     setResponseMessage('Por favor complete todos los campos');
        //     return;
        // }

        const category: Category = {
            name: values.name,
            description: values.description,
            //image: '' 
        };

        // setLoading(true);
        // const response = await categoryRepository.createWithoutImage(category);
        // setLoading(false);

        setResponseMessage(response.message);

        // limpiar inputs si fue exitoso
        if (response.success) {
            setValues({
                name: '',
                description: '',
                //image: '',
            });
        }
    };


    const resetForm = async () => {
        setValues({

            name: '',
            description: '',

        })


    }

    return {
        ...values,
        onChange,
        loading,
        createCategory,
        responseMessage,
    };
};

export default AdminCategoryCreateViewModel;