// import React, { useState, useEffect } from 'react';
// import { useForm } from 'react-hook-form';
// import { useParams, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import apiConfig from '../apiConfig';
// import { toast } from 'react-toastify';
// import AdminNavbar from './AdminNavbar';
// import adminAnimals from '../Assets/admin-animals.jpg';
// import './AddAnimal.css';

// const AddAnimal = () => {

//     const { id } = useParams();
//     const isEditMode = Boolean(id);
//     const navigate = useNavigate();

//     const { register, handleSubmit, setValue, formState: { errors } } = useForm();

//     const [imageBase64, setImageBase64] = useState('');

//     useEffect(() => {

//         if (isEditMode) {

//             const fetchAnimal = async () => {
//                 try {
//                     const res = await axios.get(`${apiConfig.baseUrl}/animals/${id}`);
//                     const animal = res.data;

//                     setValue('name', animal.animalName);
//                     setValue('category', animal.category);
//                     setValue('price', animal.price);
//                     setValue('stock', animal.stockQuantity);
//                     setValue('description', animal.description);

//                     setImageBase64(animal.coverImage || '');

//                 } catch (err) {
//                     console.error("Error fetching animal:", err);
//                     toast.error("Failed to fetch animal details.");
//                 }
//             };

//             fetchAnimal();
//         }

//     }, [id, isEditMode, setValue]);


//     const handleImageChange = (e) => {

//         const file = e.target.files[0];

//         if (file) {
//             const reader = new FileReader();

//             reader.onloadend = () => {
//                 setImageBase64(reader.result);
//             };

//             reader.readAsDataURL(file);
//         }

//     };


//     const onSubmit = async (data) => {

//         if (!imageBase64 && !isEditMode) {
//             toast.error("Image is required");
//             return;
//         }

//         const payload = {
//             animalName: data.name,
//             description: data.description,
//             price: Number(data.price),
//             stockQuantity: Number(data.stock),
//             category: data.category,
//             coverImage: imageBase64
//         };

//         try {

//             if (isEditMode) {
//                 await axios.put(`${apiConfig.baseUrl}/animals/${id}`, payload);
//                 toast.success('Animal updated successfully!');
//             } else {
//                 await axios.post(`${apiConfig.baseUrl}/animals`, payload);
//                 toast.success('Animal added successfully!');
//             }

//             navigate('/admin/view-animals');

//         } catch (err) {
//             toast.error(err.response?.data?.message || 'Operation failed.');
//         }
//     };


//     return (

//         <div className="admin-page">

//             <AdminNavbar />

//             <div className="add-animal-wrapper">

//                 <div className="add-animal-layout">

//                     {/* LEFT IMAGE */}
//                     <div className="add-animal-image-col">
//                         <img src={adminAnimals} alt="Animals" />
//                     </div>

//                     {/* FORM */}
//                     <div className="add-animal-form-col">

//                         <div className="add-animal-form-card">

//                             <h2>{isEditMode ? 'Edit Animal' : 'Add Animal'}</h2>

//                             <form onSubmit={handleSubmit(onSubmit)} className="add-animal-form">

//                                 <div className="form-group-single">
//                                     <label>Animal Name</label>
//                                     <input
//                                         type="text"
//                                         {...register('name', { required: 'Name is required' })}
//                                     />
//                                     {errors.name && (
//                                         <span className="error-text">{errors.name.message}</span>
//                                     )}
//                                 </div>

//                                 <div className="form-group-single">
//                                     <label>Description</label>
//                                     <textarea
//                                         rows="3"
//                                         {...register('description', { required: 'Description is required' })}
//                                     ></textarea>
//                                     {errors.description && (
//                                         <span className="error-text">{errors.description.message}</span>
//                                     )}
//                                 </div>

//                                 <div className="form-row">

//                                     <div className="form-group-half">
//                                         <label>Stock Available</label>
//                                         <input
//                                             type="number"
//                                             {...register('stock', {
//                                                 required: 'Stock is required',
//                                                 min: { value: 0, message: "Cannot be negative" }
//                                             })}
//                                         />
//                                         {errors.stock && (
//                                             <span className="error-text">{errors.stock.message}</span>
//                                         )}
//                                     </div>

//                                     <div className="form-group-half">
//                                         <label>Price</label>
//                                         <input
//                                             type="number"
//                                             {...register('price', {
//                                                 required: 'Price is required',
//                                                 min: { value: 1, message: "Must be > 0" }
//                                             })}
//                                         />
//                                         {errors.price && (
//                                             <span className="error-text">{errors.price.message}</span>
//                                         )}
//                                     </div>

//                                 </div>

//                                 <div className="form-group-single">
//                                     <label>Category</label>
//                                     <select
//                                         {...register('category', { required: 'Category is required' })}
//                                     >
//                                         <option value="">Select Category</option>
//                                         <option value="Dog">Dog</option>
//                                         <option value="Cat">Cat</option>
//                                         <option value="Bird">Bird</option>
//                                         <option value="Rabbit">Rabbit</option>
//                                     </select>
//                                     {errors.category && (
//                                         <span className="error-text">{errors.category.message}</span>
//                                     )}
//                                 </div>

//                                 <div className="form-group-single">
//                                     <label>Animal Image</label>
//                                     <input
//                                         type="file"
//                                         accept="image/*"
//                                         onChange={handleImageChange}
//                                     />

//                                     {imageBase64 && (
//                                         <div className="img-preview">
//                                             <img src={imageBase64} alt="Preview" />
//                                         </div>
//                                     )}
//                                 </div>

//                                 <div className="add-animal-actions">

//                                     <button type="submit" className="btn-add-submit">
//                                         {isEditMode ? 'Update Animal' : 'Add Animal'}
//                                     </button>

//                                     <button
//                                         type="button"
//                                         className="btn-add-cancel"
//                                         onClick={() => navigate('/admin/view-animals')}
//                                     >
//                                         Cancel
//                                     </button>

//                                 </div>

//                             </form>

//                         </div>

//                     </div>

//                 </div>

//             </div>

//         </div>

//     );
// };

// export default AddAnimal;
import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import apiConfig from '../apiConfig';
import { toast } from 'react-toastify';
import AdminNavbar from './AdminNavbar';
import adminAnimals from '../Assets/admin-animals.jpg';
import './AddAnimal.css';

const AddAnimal = () => {

    const { id } = useParams();
    const isEditMode = Boolean(id);
    const navigate = useNavigate();

    const { register, handleSubmit, setValue, formState: { errors } } = useForm();

    const [imageBase64, setImageBase64] = useState('');

    // ✅ FETCH ANIMAL (EDIT MODE FIXED)
    useEffect(() => {

        if (isEditMode) {

            const fetchAnimal = async () => {
                try {
                    const res = await axios.get(`${apiConfig.baseUrl}/animals/${id}`);

                    const animal = res.data; // direct response from backend

                    if (!animal) {
                        toast.error("Animal not found");
                        return;
                    }

                    setValue('name', animal.animalName);
                    setValue('breed', animal.breed || '');
                    setValue('category', animal.category);
                    setValue('price', animal.price);
                    setValue('stock', animal.stockQuantity);
                    setValue('description', animal.description);

                    setImageBase64(animal.coverImage || '');

                } catch (err) {
                    console.error("Error fetching animal:", err);
                    toast.error("Failed to fetch animal details.");
                }
            };

            fetchAnimal();
        }

    }, [id, isEditMode, setValue]);


    // ✅ IMAGE HANDLER
    const handleImageChange = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onloadend = () => {
                setImageBase64(reader.result);
            };

            reader.readAsDataURL(file);
        }
    };


    // ✅ SUBMIT
    const onSubmit = async (data) => {

        if (!imageBase64 && !isEditMode) {
            toast.error("Image is required");
            return;
        }

        const payload = {
            animalName: data.name,
            breed: data.breed,
            description: data.description,
            price: Number(data.price),
            stockQuantity: Number(data.stock),
            category: data.category,
            coverImage: imageBase64
        };

        try {

            if (isEditMode) {

                // ⚠️ Only works if backend PUT exists
                await axios.put(`${apiConfig.baseUrl}/animals/${id}`, payload);

                toast.success('Animal updated successfully!');

            } else {

                await axios.post(`${apiConfig.baseUrl}/animals`, payload);

                toast.success('Animal added successfully!');
            }

            navigate('/admin/view-animals');

        } catch (err) {
            console.error("FULL ERROR:", err); // ✅ DEBUG
            toast.error(err.response?.data?.message || 'Operation failed.');
        }
    };


    return (
        <div className="admin-page">

            <AdminNavbar />

            <div className="add-animal-wrapper">

                <div className="add-animal-layout">

                    {/* LEFT IMAGE */}
                    <div className="add-animal-image-col">
                        <img src={adminAnimals} alt="Animals" />
                    </div>

                    {/* FORM */}
                    <div className="add-animal-form-col">

                        <div className="add-animal-form-card">

                            <h2>{isEditMode ? 'Edit Animal' : 'Add Animal'}</h2>

                            <form onSubmit={handleSubmit(onSubmit)} className="add-animal-form">

                                <div className="form-group-single">
                                    <label>Animal Name</label>
                                    <input
                                        type="text"
                                        {...register('name', { required: 'Name is required' })}
                                    />
                                    {errors.name && (
                                        <span className="error-text">{errors.name.message}</span>
                                    )}
                                </div>

                                <div className="form-group-single">
                                    <label>Breed</label>
                                    <input
                                        type="text"
                                        {...register('breed', { required: 'Breed is required' })}
                                    />
                                    {errors.breed && (
                                        <span className="error-text">{errors.breed.message}</span>
                                    )}
                                </div>

                                <div className="form-group-single">
                                    <label>Description</label>
                                    <textarea
                                        rows="3"
                                        {...register('description', { required: 'Description is required' })}
                                    ></textarea>
                                    {errors.description && (
                                        <span className="error-text">{errors.description.message}</span>
                                    )}
                                </div>

                                <div className="form-row">

                                    <div className="form-group-half">
                                        <label>Stock Available</label>
                                        <input
                                            type="number"
                                            {...register('stock', {
                                                required: 'Stock is required',
                                                min: { value: 0, message: "Cannot be negative" }
                                            })}
                                        />
                                        {errors.stock && (
                                            <span className="error-text">{errors.stock.message}</span>
                                        )}
                                    </div>

                                    <div className="form-group-half">
                                        <label>Price</label>
                                        <input
                                            type="number"
                                            {...register('price', {
                                                required: 'Price is required',
                                                min: { value: 1, message: "Must be > 0" }
                                            })}
                                        />
                                        {errors.price && (
                                            <span className="error-text">{errors.price.message}</span>
                                        )}
                                    </div>

                                </div>

                                <div className="form-group-single">
                                    <label>Category</label>
                                    <select
                                        {...register('category', { required: 'Category is required' })}
                                    >
                                        <option value="">Select Category</option>
                                        <option value="Dog">Dog</option>
                                        <option value="Cat">Cat</option>
                                        <option value="Bird">Bird</option>
                                        <option value="Rabbit">Rabbit</option>
                                    </select>
                                    {errors.category && (
                                        <span className="error-text">{errors.category.message}</span>
                                    )}
                                </div>

                                <div className="form-group-single">
                                    <label>Animal Image</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />

                                    {imageBase64 && (
                                        <div className="img-preview">
                                            <img src={imageBase64} alt="Preview" />
                                        </div>
                                    )}
                                </div>

                                <div className="add-animal-actions">

                                    <button type="submit" className="btn-add-submit">
                                        {isEditMode ? 'Update Animal' : 'Add Animal'}
                                    </button>

                                    <button
                                        type="button"
                                        className="btn-add-cancel"
                                        onClick={() => navigate('/admin/view-animals')}
                                    >
                                        Cancel
                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default AddAnimal;