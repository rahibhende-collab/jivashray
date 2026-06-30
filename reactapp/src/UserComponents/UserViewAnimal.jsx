import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, ShoppingCart, MessageSquare, Star, X } from 'lucide-react';
import axios from 'axios';
import apiConfig from '../apiConfig';
import UserNavbar from './UserNavbar';
import { toast } from 'react-toastify';
import { CartContext } from '../CartContext';
import './UserViewAnimal.css';

const UserViewAnimal = () => {
    const navigate = useNavigate();
    const { addToCart } = useContext(CartContext);

    const [animals, setAnimals] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('');

    // Reviews Modal
    const [showReviewsModal, setShowReviewsModal] = useState(false);
    const [selectedPlantReviews, setSelectedPlantReviews] = useState([]);
    const [selectedAnimal, setSelectedAnimal] = useState(null);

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

    const handleAddToCart = (animal) => {
        addToCart({
            animalId: animal._id,
            name: animal.animalName,
            price: animal.price,
            image: animal.coverImage
        }, 1);
        toast.success(`${animal.animalName} added to cart!`);
    };

    const handleWriteReview = (animalId) => {
        navigate(`/user/add-review/${animalId}`);
    };

    const openReviews = async (animal) => {
        setSelectedAnimal(animal);
        try {
            const res = await axios.get(`${apiConfig.baseUrl}/reviews/animal/${animal._id}`);
            setSelectedPlantReviews(res.data.data || res.data);
        } catch (err) {
            setSelectedPlantReviews([]);
        }
        setShowReviewsModal(true);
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

    // Render Stars
    const renderStars = (rating) => {
        return [...Array(5)].map((_, index) => (
            <Star
                key={index}
                size={14}
                fill={index < rating ? "#ffc107" : "none"}
                stroke={index < rating ? "#ffc107" : "#e0e0e0"}
            />
        ));
    };

    return (
        <div className="user-page">
            <UserNavbar />
            <div className="catalog-container">
                <div className="catalog-header">
                    <h2>Discover Our Animals</h2>
                    <div className="filters">
                        <div className="search-bar">
                            <Search className="search-icon" size={20} />
                            <input type="text" placeholder="Search by Breed..." value={searchTerm}
                                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }} />
                        </div>
                        <div className="category-filter">
                            <Filter className="filter-icon" size={20} />
                            <select value={filterCategory} onChange={(e) => { setFilterCategory(e.target.value); setCurrentPage(1); }}>
                                <option value="">All Categories</option>
                                <option value="Dog">Dog</option>
                                <option value="Cat">Cat</option>
                                <option value="Bird">Bird</option>
                                <option value="Rabbit">Rabbit</option>
                            </select>
                        </div>
                    </div>
                </div>

                <div className="product-grid">
                    {currentAnimals.map(animal => (
                        <div className="product-card" key={animal._id}>
                            <div className="product-img-wrapper">
                                <img src={animal.coverImage || 'https://via.placeholder.com/200/e5ecd6/2e7d32?text=Plant'} alt={animal.animalName} />
                                <span className={`stock-badge ${animal.stockQuantity > 0 ? 'in-stock' : 'out-of-stock'}`}>
                                    {animal.stockQuantity > 0 ? `In Stock (${animal.stockQuantity})` : 'Out of Stock'}
                                </span>
                                <span className="cat-badge">{animal.category}</span>
                            </div>
                            <div className="product-details">
                                <div className="product-title-row">
                                    <h3>{animal.animalName}</h3>
                                    <span className="price">₹{animal.price}</span>
                                </div>
                                <p className="product-desc">{animal.description}</p>
                                <div className="product-actions">
                                    <button className="add-to-cart-btn" onClick={() => handleAddToCart(animal)} disabled={animal.stockQuantity === 0}>
                                        <ShoppingCart size={18} /> {animal.stockQuantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                                    </button>
                                    <div className="review-actions">
                                        <button className="view-reviews-btn" onClick={() => openReviews(animal)}>
                                            <MessageSquare size={16} /> View Reviews
                                        </button>
                                        <button className="write-review-btn" onClick={() => handleWriteReview(animal._id)}>
                                            Write Review
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                    {currentAnimals.length === 0 && (
                        <div className="no-products">No animals match your search. Try different keywords or categories.</div>
                    )}
                </div>

                {totalPages > 1 && (
                    <div className="pagination">
                        <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)}>Prev</button>
                        {[...Array(totalPages)].map((_, i) => (
                            <button key={i} className={currentPage === i + 1 ? 'active' : ''} onClick={() => setCurrentPage(i + 1)}>
                                {i + 1}
                            </button>
                        ))}
                        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)}>Next</button>
                    </div>
                )}
            </div>

            {/* Reviews Modal */}
            {showReviewsModal && selectedAnimal && (
                <div className="modal-overlay">
                    <div className="modal-content reviews-modal">
                        <div className="modal-header">
                            <h3>Reviews for {selectedAnimal.animalName}</h3>
                            <button className="close-btn" onClick={() => setShowReviewsModal(false)}>
                                <X size={24} />
                            </button>
                        </div>
                        <div className="modal-body">
                            {selectedPlantReviews.length === 0 ? (
                                <p className="no-reviews-msg">No reviews yet for this animal. Be the first to review!</p>
                            ) : (
                                <div className="modal-review-list">
                                    {selectedPlantReviews.map((review, idx) => (
                                        <div className="modal-review-item" key={review._id || review.id || idx}>
                                            <div className="mr-header">
                                                <div className="mr-user">
                                                    <span className="mr-name">{review.user?.username || review.userId || 'Anonymous'}</span>
                                                </div>
                                                <div className="mr-rating">
                                                    {renderStars(review.rating)}
                                                </div>
                                            </div>
                                            <p className="mr-text">"{review.comment || review.reviewText}"</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserViewAnimal;
