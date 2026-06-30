import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2, Search, Filter } from 'lucide-react';
import axios from 'axios';
import apiConfig from '../apiConfig';
import { toast } from 'react-toastify';
import AdminNavbar from './AdminNavbar';
import './ViewAnimal.css';

const ViewAnimal = () => {
    const navigate = useNavigate();
    const [animals, setAnimals] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('');

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;

    const fetchAnimals = async (search = '') => {
        try {
            const url = search ? `${apiConfig.baseUrl}/animals?breed=${search}` : `${apiConfig.baseUrl}/animals`;
            const res = await axios.get(url);
            setAnimals(res.data);
        } catch (err) {
            console.error("Error fetching animals:", err);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchAnimals(searchTerm);
        }, 300);
        return () => clearTimeout(timer);
    }, [searchTerm]);

    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [animalToDelete, setAnimalToDelete] = useState(null);

    const handleDeleteClick = (animal) => {
        setAnimalToDelete(animal);
        setShowDeleteModal(true);
    };

    const confirmDelete = async () => {
        if (!animalToDelete) return;
        try {
            await axios.delete(`${apiConfig.baseUrl}/animals/${animalToDelete._id}`);
            setAnimals(animals.filter(p => p._id !== animalToDelete._id));
            toast.success("Animal deleted successfully.");
            setShowDeleteModal(false);
            setAnimalToDelete(null);
        } catch (err) {
            toast.error("Error deleting animal. Please try again.");
            setShowDeleteModal(false);
        }
    };

    const cancelDelete = () => {
        setShowDeleteModal(false);
        setAnimalToDelete(null);
    };

    const editAnimal = (id) => {
        navigate(`/admin/edit-animal/${id}`);
    };

    // Filter Logic
    const filteredAnimals = animals.filter(animal => {
        const matchesCategory = filterCategory ? animal.category === filterCategory : true;
        return matchesCategory;
    });

    // Pagination Logic
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentAnimals = filteredAnimals.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredAnimals.length / itemsPerPage);

    const handlePageChange = (pageNum) => {
        setCurrentPage(pageNum);
    };

    return (
        <div className="admin-page">
            <AdminNavbar />
            <div className="view-animal-container">
                <div className="header-actions">
                    <h2>Manage Animals</h2>
                    <div className="filters">
                        <div className="search-bar">
                            <Search className="search-icon" size={20} />
                            <input
                                type="text"
                                placeholder="Search by Breed..."
                                value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                            />
                        </div>
                        <div className="category-filter">
                            <Filter className="filter-icon" size={20} />
                            <select
                                value={filterCategory}
                                onChange={(e) => { setFilterCategory(e.target.value); setCurrentPage(1); }}
                            >
                                <option value="">All Categories</option>
                                <option value="Dog">Dog</option>
                                <option value="Cat">Cat</option>
                                <option value="Bird">Bird</option>
                                <option value="Rabbit">Rabbit</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="animal-grid">
                    {currentAnimals.map(animal => (
                        <div className="animal-card" key={animal._id}>
                            <div className="animal-img-container">
                                <img src={animal.coverImage || 'https://via.placeholder.com/150/e5ecd6/2e7d32?text=Plant'} alt={animal.animalName} />
                                <span className="category-badge">{animal.category}</span>
                            </div>
                            <div className="animal-info">
                                <h3>{animal.animalName}</h3>
                                <p className="price">₹{animal.price}</p>
                                <p className="stock">Stock: {animal.stockQuantity}</p>
                                <p className="desc">{animal.description}</p>

                                <div className="card-actions">
                                    <button className="edit-btn" onClick={() => editAnimal(animal._id)} title="Edit">
                                        <Pencil size={18} /> Edit
                                    </button>
                                    <button className="delete-btn" onClick={() => handleDeleteClick(animal)} title="Delete">
                                        <Trash2 size={18} /> Delete
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                    {currentAnimals.length === 0 && (
                        <div className="no-results">No animals found matching your criteria.</div>
                    )}
                </div>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button
                            disabled={currentPage === 1}
                            onClick={() => handlePageChange(currentPage - 1)}
                        >
                            Prev
                        </button>
                        {[...Array(totalPages)].map((_, i) => (
                            <button
                                key={i}
                                className={currentPage === i + 1 ? 'active' : ''}
                                onClick={() => handlePageChange(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            disabled={currentPage === totalPages}
                            onClick={() => handlePageChange(currentPage + 1)}
                        >
                            Next
                        </button>
                    </div>
                )}
                {showDeleteModal && (
                    <div className="logout-modal-overlay">
                        <div className="logout-modal-card">
                            <p>Are you sure you want to delete "{animalToDelete?.animalName}"? This action cannot be undone.</p>
                            <div className="logout-modal-actions">
                                <button className="btn-confirm-logout" style={{ backgroundColor: '#d32f2f' }} onClick={confirmDelete}>Yes, Delete</button>
                                <button className="btn-cancel-logout" onClick={cancelDelete}>Cancel</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ViewAnimal;
